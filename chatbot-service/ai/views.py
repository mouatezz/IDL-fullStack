from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .serializers import TranslateRequestSerializer, SummarizeRequestSerializer
from transformers import pipeline
import torch



translators = {}  
try:
    translators['fr'] = pipeline("translation", model="Helsinki-NLP/opus-mt-en-fr")
    summarizer = pipeline("summarization", model="facebook/bart-large-cnn")
except Exception as e:
    print(f"Model loading error: {e}")
    summarizer = None


@api_view(['POST'])
def translate_text(request):
    serializer = TranslateRequestSerializer(data=request.data)
    if not serializer.is_valid():
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    text = serializer.validated_data['text']
    target_lang = serializer.validated_data.get('target_lang', 'fr')
    
    # Validate target_lang
    valid_langs = ['fr', 'es', 'de', 'it']
    if target_lang not in valid_langs:
        return Response(
            {"error": f"target_lang must be one of {valid_langs}"},
            status=status.HTTP_400_BAD_REQUEST
        )
    
    # Load model if not cached
    if target_lang not in translators:
        try:
            model_name = f"Helsinki-NLP/opus-mt-en-{target_lang}"
            translators[target_lang] = pipeline("translation", model=model_name)
        except Exception as e:
            return Response(
                {"error": f"Failed to load translation model for {target_lang}: {str(e)}"},
                status=500
            )
    
    translator = translators[target_lang]
    if not translator:
        return Response({"error": "Translation model not available"}, status=500)

    try:
        result = translator(text, max_length=512)[0]['translation_text']
        return Response({
            "input": text,
            "translated": result,
            "target_language": target_lang
        })
    except Exception as e:
        return Response({"error": str(e)}, status=500)


@api_view(['POST'])
def summarize_text(request):
    serializer = SummarizeRequestSerializer(data=request.data)
    if not serializer.is_valid():
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    text = serializer.validated_data['text']
    if not summarizer:
        return Response({"error": "Summarization model not available"}, status=500)

    try:
        result = summarizer(text, max_length=150, min_length=30, do_sample=False)[0]['summary_text']
        return Response({
            "input": text,
            "summary": result
        })
    except Exception as e:
        return Response({"error": str(e)}, status=500)

