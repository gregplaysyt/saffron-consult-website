from django.urls import path

from . import views

urlpatterns = [
    path('destinations/', views.DestinationListView.as_view()),
    path('news/', views.NewsListView.as_view()),
    path('forum/threads/', views.ForumThreadListView.as_view()),
    path('forum/stats/', views.ForumStatsView.as_view()),
    path('team/', views.TeamListView.as_view()),
    path('enquiries/', views.EnquiryCreateView.as_view()),
    path('health/', views.HealthView.as_view()),
]
