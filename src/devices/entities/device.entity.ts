import { User } from "../../users/entities/user.entity";
import { Column, CreateDateColumn, DeleteDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

@Entity()
export class Device {
    @PrimaryGeneratedColumn('uuid')
    uuid: string

    @Column()
    description: string

    @Column()
    handheld: boolean

    @Column()
    nativeSystem: string

    @ManyToOne(() => User)
    @JoinColumn({ name: 'userUuid'})
    user: User

    @Column({ name: 'userUuid '})
    userUuid: string

    @CreateDateColumn()
    createdAt: Date

    @UpdateDateColumn()
    updatedAt: Date

    @DeleteDateColumn()
    deletedAt: Date
}
