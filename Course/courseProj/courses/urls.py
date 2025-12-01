from django.urls import path
from . import views


urlpatterns = [
	# Course CRUD - root path must be first
	path('', views.course_list, name='course_list'),  # GET, POST /courses/
	
	# Specific string paths (must come before generic int paths)
	path('enroll/', views.enroll_student, name='enroll'),  # POST /courses/enroll/
	path('search/', views.search_courses, name='search_courses'),  # GET /courses/search/?q=...
	path('student/<int:student_id>/', views.get_student_courses, name='get_student_courses'),  # GET /courses/student/{student_id}/
	
	# Paths with specific suffixes (must come before generic int path)
	path('<int:course_id>/students/', views.get_students_in_course, name='students_in_course'),  # GET /courses/{id}/students/
	
	# Generic int path (must be last to avoid conflicts)
	path('<int:pk>/', views.course_detail, name='course_detail'),  # GET, PUT, DELETE /courses/{id}/
]



