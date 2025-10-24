import {
  AlreadyRegistered as AlreadyRegisteredEvent,
  RegisterStudent as RegisterStudentEvent,
  StudentStatus as StudentStatusEvent
} from "../generated/StudentManagement/StudentManagement"
import {
  AlreadyRegistered,
  RegisterStudent,
  StudentStatus
} from "../generated/schema"

export function handleAlreadyRegistered(event: AlreadyRegisteredEvent): void {
  let entity = new AlreadyRegistered(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.internal_id = event.params.id
  entity.name = event.params.name
  entity.status = event.params.status

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

export function handleRegisterStudent(event: RegisterStudentEvent): void {
  let entity = new RegisterStudent(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.internal_id = event.params.id
  entity.name = event.params.name
  entity.course = event.params.course
  entity.status = event.params.status

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}

export function handleStudentStatus(event: StudentStatusEvent): void {
  let entity = new StudentStatus(
    event.transaction.hash.concatI32(event.logIndex.toI32())
  )
  entity.internal_id = event.params.id
  entity.name = event.params.name
  entity.course = event.params.course
  entity.status = event.params.status

  entity.blockNumber = event.block.number
  entity.blockTimestamp = event.block.timestamp
  entity.transactionHash = event.transaction.hash

  entity.save()
}
