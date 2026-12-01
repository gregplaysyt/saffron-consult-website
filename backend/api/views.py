from rest_framework import status
from rest_framework.generics import ListAPIView
from rest_framework.response import Response
from rest_framework.views import APIView

from .models import Destination, ForumThread, NewsArticle, TeamMember
from .serializers import (
    DestinationSerializer,
    EnquirySerializer,
    ForumThreadSerializer,
    NewsArticleSerializer,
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
