import type { CreateUserInput, UpdateUserInput, User } from "@shiori/shared"
import { hash } from "bcryptjs"

import { toUser } from "@/db/mappers"
import { ConflictError, NotFoundError } from "@/errors/app-error"
import type { EventBus } from "@/events/event-bus"
import { UsersRepository } from "@/modules/users/users.repository"

export class UsersService {
  constructor(
    private readonly repository: UsersRepository,
    private readonly events: EventBus,
  ) {}

  list(): Promise<User[]> {
    return this.repository.list()
  }

  async create(input: CreateUserInput): Promise<User> {
    const email = input.email.trim().toLowerCase()
    const existing = await this.repository.findByEmail(email)
    if (existing) throw new ConflictError("A user with that email already exists")
    const passwordHash = await hash(input.password, 12)
    const user = await this.repository.create(input, passwordHash)
    this.events.emit("user.created", { user })
    return user
  }

  async delete(id: string, actorId: string): Promise<void> {
    const user = await this.repository.findById(id)
    if (!user) throw new NotFoundError("User not found")
    if (user.id === actorId) throw new ConflictError("You cannot delete your own account")
    if (user.role === "admin") {
      const adminCount = await this.repository.countAdmins()
      if (adminCount <= 1) throw new ConflictError("The last administrator cannot be deleted")
    }
    const deleted = await this.repository.delete(id)
    if (!deleted) throw new NotFoundError("User not found")
    this.events.emit("user.deleted", { user: toUser(user) })
  }

  async update(id: string, input: UpdateUserInput): Promise<User> {
    const current = await this.repository.findById(id)
    if (!current) throw new NotFoundError("User not found")
    if (input.email) {
      const email = input.email.trim().toLowerCase()
      if (email !== current.email) {
        const existing = await this.repository.findByEmail(email)
        if (existing && existing.id !== id) {
          throw new ConflictError("A user with that email already exists")
        }
      }
    }
    const passwordHash = input.password ? await hash(input.password, 12) : undefined
    const user = await this.repository.update(id, input, passwordHash)
    if (!user) throw new NotFoundError("User not found")
    this.events.emit("user.updated", { user })
    return user
  }
}
