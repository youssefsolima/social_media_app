import { CreateOptions, HydratedArraySubdocument, HydratedDocument, Model, MongooseUpdateQueryOptions, PopulateOptions, ProjectionType, QueryFilter, QueryOptions, UpdateQuery } from "mongoose";

export abstract class DataRepository<T> {
    constructor(protected readonly model: Model<T>) { }

    async create({ data, options }: {
        data: Array<Partial<T>>;
        options?: CreateOptions | null;
    }): Promise<HydratedDocument<T>[] | null> {
        return await this.model.create(data as any, options ?? undefined) || null;
    }
    async findById({ _id, select, options }: {
        _id?: string;
        select?: ProjectionType<T> | null;
        options?: QueryOptions<T> | null;
    }) {
        const doc = this.model.findById(_id).select(select || "");
        if (options?.populate) {
            doc.populate(options.populate as PopulateOptions[]);
        }
        return await doc.exec();
    }
    async findOne({ filter, select, options }: {
        filter?: QueryFilter<T>;
        select?: ProjectionType<T> | null;
        options?: QueryOptions<T> | null;
    }) {
        const doc = this.model.findOne(filter).select(select || "");
        if (options?.populate) {
            doc.populate(options.populate as PopulateOptions[]);
        }
        return await doc.exec();
    }
    async updateone({ filter, update, options }: {
        filter: QueryFilter<T>;
        update: UpdateQuery<T>;
        options?: MongooseUpdateQueryOptions<T> | null;
    }) {
        return await this.model.updateOne(filter, { ...update, $inc: { __v: 1 } }, options ?? undefined);
    }
    async insertMany({
        data,
    }: {
        data: Array<T>[];
    }) {
        return await this.model.insertMany(data as any) || null;
    }
}