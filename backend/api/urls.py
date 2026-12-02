from django.urls import path

from . import views

urlpatterns = [
    path('destinations/', views.DestinationListView.as_view()),
    path('news/', views.NewsListView.as_view()),
    path('forum/threads/', views.ForumThreadListView.as_view()),
    path('forum/stats/', views.ForumStatsView.as_view()),
    path('team/', views.TeamListView.as_view()),
    path('enquiries/', views.EnquiryCreateView.as_view()),
    path('auth/register/', views.RegisterView.as_view()),
    path('auth/login/', views.LoginView.as_view()),
    path('auth/me/', views.MeView.as_view()),
    path('retreats/', views.RetreatListView.as_view()),
    path('retreats/<slug:slug>/', views.RetreatDetailView.as_view()),
    path('flights/', views.FlightListView.as_view()),
    path('bookings/', views.BookingCreateView.as_view()),
    path('bookings/mine/', views.MyBookingsView.as_view()),
    path('bookings/<str:reference>/', views.BookingDetailView.as_view()),
    path('bookings/<str:reference>/pay/', views.BookingPayView.as_view()),
    path('bookings/<str:reference>/consultation/', views.ConsultationSubmitView.as_view()),
    path('bookings/<str:reference>/messages/', views.MessageListView.as_view()),
    path('health/', views.HealthView.as_view()),
]
