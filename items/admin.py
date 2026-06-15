from django.contrib import admin
from .models import LostFoundItem

@admin.register(LostFoundItem)
class LostFoundItemAdmin(admin.ModelAdmin):
    list_display = ('title', 'category', 'contact_info', 'created_at', 'is_resolved')
    list_filter = ('category', 'is_resolved', 'created_at')
    search_fields = ('title', 'description', 'contact_info')
    ordering = ('-created_at',)