from django.contrib import admin

from .models import (
    Booking, ConsultationForm, Destination, Enquiry, Flight, ForumThread,
    NewsArticle, Retreat, TeamMember, ThreadMessage,
)


@admin.register(Destination)
class DestinationAdmin(admin.ModelAdmin):
    list_display = ('name', 'country', 'region', 'nights', 'price')
    list_filter = ('region',)
    prepopulated_fields = {'slug': ('name',)}


@admin.register(NewsArticle)
class NewsArticleAdmin(admin.ModelAdmin):
    list_display = ('title', 'category', 'date', 'read_time', 'author')
    list_filter = ('category',)


@admin.register(ForumThread)
class ForumThreadAdmin(admin.ModelAdmin):
    list_display = ('title', 'category', 'author_name', 'replies_count', 'last_activity')
    list_filter = ('category',)


@admin.register(TeamMember)
class TeamMemberAdmin(admin.ModelAdmin):
    list_display = ('name', 'role', 'focus', 'initials')


@admin.register(Enquiry)
class EnquiryAdmin(admin.ModelAdmin):
    list_display = ('name', 'email', 'destination', 'created_at')
    readonly_fields = ('created_at',)


@admin.register(Retreat)
class RetreatAdmin(admin.ModelAdmin):
    list_display = ('name', 'location', 'region', 'duration_nights', 'price_per_person')
    list_filter = ('region',)
    prepopulated_fields = {'slug': ('name',)}


@admin.register(Flight)
class FlightAdmin(admin.ModelAdmin):
    list_display = ('carrier', 'flight_number', 'departure_airport', 'arrival_airport', 'price_per_person')


class ConsultationFormInline(admin.TabularInline):
    model = ConsultationForm
    extra = 0


@admin.register(Booking)
class BookingAdmin(admin.ModelAdmin):
    list_display = ('reference', 'retreat_name', 'contact_name', 'contact_email', 'check_in', 'party_size', 'total', 'status', 'created_at')
    list_filter = ('status', 'consultation_status')
    search_fields = ('reference', 'retreat_name', 'contact_name', 'contact_email')
    readonly_fields = ('reference', 'created_at')
    inlines = (ConsultationFormInline,)


@admin.register(ThreadMessage)
class ThreadMessageAdmin(admin.ModelAdmin):
    list_display = ('booking', 'sender_role', 'text', 'created_at')
    list_filter = ('sender_role',)
