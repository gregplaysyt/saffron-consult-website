import secrets

from django.db.models import Q
from django.shortcuts import get_object_or_404
from rest_framework import status
from rest_framework.generics import ListAPIView, RetrieveAPIView
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import (
    Booking, ConsultationForm, Destination, Enquiry, Flight, ForumThread,
    NewsArticle, Retreat, TeamMember, ThreadMessage,
)
from .serializers import (
    BookingSerializer,
    DestinationSerializer,
    EnquirySerializer,
    FlightSerializer,
    ForumThreadSerializer,
    NewsArticleSerializer,
    RetreatSerializer,
    TeamMemberSerializer,
    ThreadMessageSerializer,
)

# Fixed community numbers from the design spec's forum stats.
FORUM_STATS = {
    'members': 1840,
    'threads': 6214,
    'replies_today': 34,
    'consultants': 11,
}


class HealthView(APIView):
    def get(self, request):
        return Response({'status': 'ok'})


class DestinationListView(ListAPIView):
    queryset = Destination.objects.all()
    serializer_class = DestinationSerializer


class NewsListView(ListAPIView):
    queryset = NewsArticle.objects.all()
    serializer_class = NewsArticleSerializer


class ForumThreadListView(ListAPIView):
    queryset = ForumThread.objects.all()
    serializer_class = ForumThreadSerializer


class ForumStatsView(APIView):
    def get(self, request):
        return Response(FORUM_STATS)


class TeamListView(ListAPIView):
    queryset = TeamMember.objects.all()
    serializer_class = TeamMemberSerializer


class EnquiryCreateView(APIView):
    def post(self, request):
        serializer = EnquirySerializer(data=request.data)
        if serializer.is_valid():
            enquiry = serializer.save()
            return Response(
                {'id': enquiry.id, 'status': 'received'},
                status=status.HTTP_201_CREATED,
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


# --- Auth ---

from django.contrib.auth import authenticate, get_user_model
from rest_framework.authtoken.models import Token
from rest_framework.permissions import IsAuthenticated

from .serializers import (
    FlightSerializer, LoginSerializer, RegisterSerializer,
    RetreatSerializer, UserSerializer,
)

User = get_user_model()


class RegisterView(APIView):
    def post(self, request):
        serializer = RegisterSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        user = serializer.save()
        token, _ = Token.objects.get_or_create(user=user)
        return Response(
            {'token': token.key, 'user': UserSerializer(user).data},
            status=status.HTTP_201_CREATED,
        )


class LoginView(APIView):
    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
        email = serializer.validated_data['email'].strip().lower()
        password = serializer.validated_data['password']
        # Log in by email address, not by username, so accounts whose
        # username differs from their email (e.g. the admin) still work.
        user = User.objects.filter(email__iexact=email).first()
        if user is not None:
            user = authenticate(request, username=user.username, password=password)
        if user is None:
            return Response(
                {'detail': 'Incorrect email or password.'},
                status=status.HTTP_400_BAD_REQUEST,
            )
        token, _ = Token.objects.get_or_create(user=user)
        return Response({'token': token.key, 'user': UserSerializer(user).data})


class MeView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        return Response(UserSerializer(request.user).data)

# --- Retreats & flights ---

class RetreatListView(ListAPIView):
    queryset = Retreat.objects.all()
    serializer_class = RetreatSerializer


class RetreatDetailView(RetrieveAPIView):
    queryset = Retreat.objects.all()
    serializer_class = RetreatSerializer
    lookup_field = 'slug'


class FlightListView(ListAPIView):
    queryset = Flight.objects.all()
    serializer_class = FlightSerializer


# --- Bookings & payment (mocked) ---

def _make_reference():
    """Short, unambiguous booking code without look-alike characters."""
    alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
    return 'SFN-' + ''.join(secrets.choice(alphabet) for _ in range(6))


class BookingCreateView(APIView):
    def post(self, request):
        serializer = BookingSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

        party = serializer.validated_data['party_size']
        price_per_person = serializer.validated_data['price_per_person']
        flights = serializer.validated_data.get('flights') or []
        flights_total = sum(int(f.get('price_per_person', 0)) for f in flights)

        booking = serializer.save(
            reference=_make_reference(),
            # Total is derived here, so a tampered client value cannot change it.
            total=(party * price_per_person) + (party * flights_total),
            user=request.user if request.user.is_authenticated else None,
        )
        return Response(BookingSerializer(booking).data, status=status.HTTP_201_CREATED)


class BookingDetailView(RetrieveAPIView):
    queryset = Booking.objects.all()
    serializer_class = BookingSerializer
    lookup_field = 'reference'
    lookup_url_kwarg = 'reference'


class BookingPayView(APIView):
    """Mocked payment. In test mode this always succeeds; wiring a real
    Paystack checkout replaces the body of this method later."""

    def post(self, request, reference):
        booking = get_object_or_404(Booking, reference=reference)
        booking.status = Booking.Status.CONFIRMED
        booking.save(update_fields=['status'])
        return Response(BookingSerializer(booking).data)


# --- My bookings & consultation forms ---

class MyBookingsView(APIView):
    """Lists the signed-in traveller's bookings. Bookings are matched by the
    contact email captured at checkout, so an account created later still
    finds trips booked under the same address."""

    permission_classes = [IsAuthenticated]

    def get(self, request):
        email = (request.user.email or '').strip().lower()
        # Match by the signed-in account first, then by contact email, so a trip
        # is never "lost" if the checkout email differed slightly from the account.
        bookings = Booking.objects.filter(
            Q(user=request.user) | Q(contact_email__iexact=email)
        ).order_by('-created_at')
        return Response(BookingSerializer(bookings, many=True).data)


class ConsultationSubmitView(APIView):
    """Stores the per-traveller wellness questionnaire and marks the booking's
    consultation as submitted. Re-submitting replaces the previous answers."""

    def post(self, request, reference):
        booking = get_object_or_404(Booking, reference=reference)
        forms = request.data.get('forms')

        if not isinstance(forms, list) or len(forms) != booking.party_size:
            return Response(
                {'detail': f'Please complete all {booking.party_size} traveller sections.'},
                status=status.HTTP_400_BAD_REQUEST,
            )

        booking.consultation_forms.all().delete()
        for index, raw in enumerate(forms):
            raw = raw or {}
            ConsultationForm.objects.create(
                booking=booking,
                traveler_index=index,
                dietary_requirements=raw.get('dietaryRequirements', ''),
                activity_level=raw.get('activityLevel', 'gentle'),
                preferred_spa_treatments=raw.get('preferredSpaTreatments', ''),
                medical_notes=raw.get('medicalNotes', ''),
                preferred_contact_time=raw.get('preferredContactTime', ''),
            )

        booking.consultation_status = Booking.ConsultationStatus.SUBMITTED
        booking.save(update_fields=['consultation_status'])
        return Response(BookingSerializer(booking).data)


# --- Chat with consultants ---

class MessageListView(APIView):
    """Lists a booking's conversation and lets the customer post a message."""

    def get(self, request, reference):
        booking = get_object_or_404(Booking, reference=reference)
        messages = booking.messages.all()
        return Response(ThreadMessageSerializer(messages, many=True).data)

    def post(self, request, reference):
        booking = get_object_or_404(Booking, reference=reference)
        text = (request.data.get('text') or '').strip()
        if not text:
            return Response(
                {'detail': 'Message cannot be empty.'},
                status=status.HTTP_400_BAD_REQUEST,
            )
        message = ThreadMessage.objects.create(
            booking=booking,
            sender_role=ThreadMessage.SenderRole.CUSTOMER,
            text=text,
        )
        return Response(
            ThreadMessageSerializer(message).data,
            status=status.HTTP_201_CREATED,
        )
