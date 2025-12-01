from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status

from .models import Course, StudentCourse
from .serializers import CourseSerializer, StudentCourseSerializer


# === COURSE CRUD ===
@api_view(['GET', 'POST'])
def course_list(request):
	if request.method == 'GET':
		courses = Course.objects.all()
		serializer = CourseSerializer(courses, many=True)
		return Response(serializer.data)
	elif request.method == 'POST':
		serializer = CourseSerializer(data=request.data)
		if serializer.is_valid():
			serializer.save()
			return Response(serializer.data, status=status.HTTP_201_CREATED)
		return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET', 'PUT', 'DELETE'])
def course_detail(request, pk):
	try:
		course = Course.objects.get(pk=pk)
	except Course.DoesNotExist:
		return Response({"error": "Course not found"}, status=status.HTTP_404_NOT_FOUND)
	
	if request.method == 'GET':
		serializer = CourseSerializer(course)
		return Response(serializer.data)
	elif request.method == 'PUT':
		serializer = CourseSerializer(course, data=request.data, partial=True)
		if serializer.is_valid():
			serializer.save()
			return Response(serializer.data)
		return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
	elif request.method == 'DELETE':
		course.delete()
		return Response(status=status.HTTP_204_NO_CONTENT)


# === ENROLLMENT ===
@api_view(['POST'])
def enroll_student(request):
	serializer = StudentCourseSerializer(data=request.data)
	if serializer.is_valid():
		serializer.save()
		return Response(serializer.data, status=status.HTTP_201_CREATED)
	return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)


@api_view(['GET'])
def get_students_in_course(request, course_id):
	student_courses = StudentCourse.objects.filter(course_id=course_id)
	serializer = StudentCourseSerializer(student_courses, many=True)
	return Response(serializer.data)


@api_view(['GET'])
def get_student_courses(request, student_id):
	student_courses = StudentCourse.objects.filter(student_id=student_id)
	if not student_courses.exists():
		return Response({"error": "Student not enrolled in any courses"}, status=status.HTTP_404_NOT_FOUND)
	
	courses = [sc.course for sc in student_courses]
	serializer = CourseSerializer(courses, many=True)
	return Response(serializer.data)


# === SEARCH COURSES ===
@api_view(['GET'])
def search_courses(request):
	query = request.GET.get('q', '')
	courses = Course.objects.filter(
		name__icontains=query
	) | Course.objects.filter(
		instructor__icontains=query
	) | Course.objects.filter(
		category__icontains=query
	)
	serializer = CourseSerializer(courses, many=True)
	return Response(serializer.data)

