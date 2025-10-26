import { BigInt } from "@graphprotocol/graph-ts";
import {
  RegisterStudent as RegisterStudentEvent,
  StudentStatus as StudentStatusEvent,
  AlreadyRegistered as AlreadyRegisteredEvent,
  StudentManagement as StudentManagementContract,
} from "../generated/StudentManagement/StudentManagement";

import { Student } from "../generated/schema";

function mapCourses(value: i32): string {
  const Courses = [
    "MATHEMATIC",
    "STATISTIC",
    "COMPUTER_SCIENCE",
    "CYBER_SECURITY",
    "MEDICINE",
  ];

  return Courses[value];
}

function mapStatus(value: i32): string {
  const Status = ["ACTIVE", "SUSPENDED", "RUSTICATED"];

  return Status[value];
}

export function handleRegisterStudent(event: RegisterStudentEvent): void {
  let student = Student.load(event.params.id.toHexString());

  if (!student) {
    student = new Student(event.params.id.toHexString());
  }

  student.id = event.params.id.toHexString();
  student.name = event.params.name;
  student.course = mapCourses(event.params.course);
  student.status = mapStatus(event.params.status);
  student.save();
}

export function handleStudentStatus(event: StudentStatusEvent): void {
  let student = Student.load(event.params.id.toHexString());
  if (student) {
    student.status = mapStatus(event.params.status);

    student.save();
  }
}

export function handleAlreadyRegistered(event: AlreadyRegisteredEvent): void {
  let student = Student.load(event.params.id.toHexString());

  if (student) {
    student.status = mapStatus(event.params.status);

    student.save();
  }
}
