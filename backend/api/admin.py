from django.contrib import admin

from .models import Destination, Enquiry, ForumThread, NewsArticle, TeamMember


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
