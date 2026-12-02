from rest_framework import status
from rest_framework.generics import ListAPIView, RetrieveAPIView
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import (
    Destination, Enquiry, Flight, ForumThread, NewsArticle, Retreat,
    TeamMember,
)
from .serializers import (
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
