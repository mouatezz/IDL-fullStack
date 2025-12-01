from django.db import models


class Course(models.Model):
	name = models.CharField(max_length=200)
	instructor = models.CharField(max_length=100)
	category = models.CharField(max_length=100, blank=True)
	schedule = models.CharField(max_length=100, blank=True)

	def __str__(self):
		return self.name


class StudentCourse(models.Model):
	student_id = models.BigIntegerField()
	course = models.ForeignKey(Course, on_delete=models.CASCADE, related_name='student_courses')

	class Meta:
		unique_together = ('student_id', 'course')
		db_table = 'student_course'

	def __str__(self):
		return f"Student {self.student_id} in {self.course.name}"
