from rest_framework import serializers


class TranslateRequestSerializer(serializers.Serializer):
    text = serializers.CharField(max_length=1000)
    target_lang = serializers.CharField(max_length=2, required=False, default='fr')


class SummarizeRequestSerializer(serializers.Serializer):
    text = serializers.CharField(max_length=5000)




