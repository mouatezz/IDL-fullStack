from django.contrib import admin
from .models import ChatHistory


@admin.register(ChatHistory)
class ChatHistoryAdmin(admin.ModelAdmin):
    list_display = ['id', 'action', 'input_text', 'output_text', 'timestamp']
    list_filter = ['action', 'timestamp']
    search_fields = ['input_text', 'output_text']
    readonly_fields = ['timestamp']

