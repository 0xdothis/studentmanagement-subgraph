import { newMockEvent } from "matchstick-as"
import { ethereum, Address } from "@graphprotocol/graph-ts"
import {
  AlreadyRegistered,
  RegisterStudent,
  StudentStatus
} from "../generated/StudentManagement/StudentManagement"

export function createAlreadyRegisteredEvent(
  id: Address,
  name: string,
  status: i32
): AlreadyRegistered {
  let alreadyRegisteredEvent = changetype<AlreadyRegistered>(newMockEvent())

  alreadyRegisteredEvent.parameters = new Array()

  alreadyRegisteredEvent.parameters.push(
    new ethereum.EventParam("id", ethereum.Value.fromAddress(id))
  )
  alreadyRegisteredEvent.parameters.push(
    new ethereum.EventParam("name", ethereum.Value.fromString(name))
  )
  alreadyRegisteredEvent.parameters.push(
    new ethereum.EventParam(
      "status",
      ethereum.Value.fromUnsignedBigInt(BigInt.fromI32(status))
    )
  )

  return alreadyRegisteredEvent
}

export function createRegisterStudentEvent(
  id: Address,
  name: string,
  course: i32,
  status: i32
): RegisterStudent {
  let registerStudentEvent = changetype<RegisterStudent>(newMockEvent())

  registerStudentEvent.parameters = new Array()

  registerStudentEvent.parameters.push(
    new ethereum.EventParam("id", ethereum.Value.fromAddress(id))
  )
  registerStudentEvent.parameters.push(
    new ethereum.EventParam("name", ethereum.Value.fromString(name))
  )
  registerStudentEvent.parameters.push(
    new ethereum.EventParam(
      "course",
      ethereum.Value.fromUnsignedBigInt(BigInt.fromI32(course))
    )
  )
  registerStudentEvent.parameters.push(
    new ethereum.EventParam(
      "status",
      ethereum.Value.fromUnsignedBigInt(BigInt.fromI32(status))
    )
  )

  return registerStudentEvent
}

export function createStudentStatusEvent(
  id: Address,
  name: string,
  course: i32,
  status: i32
): StudentStatus {
  let studentStatusEvent = changetype<StudentStatus>(newMockEvent())

  studentStatusEvent.parameters = new Array()

  studentStatusEvent.parameters.push(
    new ethereum.EventParam("id", ethereum.Value.fromAddress(id))
  )
  studentStatusEvent.parameters.push(
    new ethereum.EventParam("name", ethereum.Value.fromString(name))
  )
  studentStatusEvent.parameters.push(
    new ethereum.EventParam(
      "course",
      ethereum.Value.fromUnsignedBigInt(BigInt.fromI32(course))
    )
  )
  studentStatusEvent.parameters.push(
    new ethereum.EventParam(
      "status",
      ethereum.Value.fromUnsignedBigInt(BigInt.fromI32(status))
    )
  )

  return studentStatusEvent
}
