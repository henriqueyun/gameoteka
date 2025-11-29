import { Column, CreateDateColumn, DeleteDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";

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

    @CreateDateColumn()
    createdAt: Date

    @UpdateDateColumn()
    updatedAt: Date

    @DeleteDateColumn()
    deletedAt: Date
}
