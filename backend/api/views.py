import secrets

from django.shortcuts import get_object_or_404
from rest_framework import status
from rest_framework.generics import ListAPIView, RetrieveAPIView
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import (
    Booking, Destination, Enquiry, Flight, ForumThread, NewsArticle,
    Retreat, TeamMember,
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
        user = authenticate(request, username=email, password=password)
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
