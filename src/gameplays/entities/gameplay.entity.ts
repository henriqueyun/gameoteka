import { User } from "../../users/entities/user.entity"
import { BacklogGame } from "../../backlog-games/entities/backlog-game.entity";
import { Device } from "../../devices/entities/device.entity";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, JoinColumn, ManyToOne, OneToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity()
export class Gameplay {
    @PrimaryGeneratedColumn('uuid')
    uuid: string

    @OneToOne(type => BacklogGame)
    @JoinColumn({ name: 'backlogGameUuid' })
    backlogGame: BacklogGame

    @Column({ name: 'backlogGameUuid' })
    backlogGameUuid: string

    @Column({ nullable: true })
    timeSpent: number

    @Column({ default: 'playing' })
    status: 'playing' | 'paused' | 'completed' | 'playing with someone'

    @Column({ nullable: true })
    party: string

    @Column({ nullable: true })
    emulator: string

    @ManyToOne(() => Device, { nullable: true })
    @JoinColumn()
    device: Device

    @Column({ nullable: true })
    deviceUuid: string

    @Column({ nullable: true, default: false })
    hasFullCompletion: boolean

    @Column({ nullable: true, default: false })
    hasPlatinum: boolean

    @Column({ nullable: true })
    completionRequirement: string

    @Column({ nullable: true })
    rating: number // 1-10

    @Column()
    order: number

    @Column({ nullable: true })
    additionalInfo: string

    @ManyToOne(() => User)
    @JoinColumn({ name: 'userUuid' })
    user: User

    @Column({ name: 'userUuid' })
    userUuid: string

    @CreateDateColumn()
    createdAt: string

    @UpdateDateColumn()
    updatedAt: string

    @DeleteDateColumn()
    deletedAt: string
}
