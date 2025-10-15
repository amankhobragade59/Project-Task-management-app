
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';
import TaskTable from '../Task/TaskTable';

export default function Show({ auth, project,tasks,queryParams }) {
    return (

        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                    Project
                </h2>
            }
        >
            <Head title="Project" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg dark:bg-gray-800">
                        <div className="p-6 text-gray-900 dark:text-gray-100">
                            <div className="container mx-auto p-4">
                                <div className='overflow-auto'>
                                    <div className='flex gap-2 flex-col justify-center items-start'>
                                        <div className='flex gap-2'>
                                            <span>Project Name:</span>
                                            <p className='text-gray-400'>{project.name}</p>
                                        </div>
                                        <div className='flex gap-2'>
                                            <span>Project Status:</span>
                                            <p className='text-gray-400'>{project.status}</p>
                                        </div>
                                        <span>Project description:</span>
                                        <p className='text-gray-400'>{project.description}</p>
                                        <div className='grid grid-cols-2 gap-5'>
                                            <div>
                                                <span>Due date:</span>
                                                <p className='text-gray-400'>{project.due_date}</p>
                                            </div>
                                            <div>
                                                <span>Create date:</span>
                                                <p className='text-gray-400'>{project.created_at}</p>
                                            </div>
                                            <div>
                                                <span>Created By:</span>
                                                <p className='text-gray-400'>{project.createdBy.name}</p>
                                            </div>
                                            <div>
                                                <span>Updated By:</span>
                                                <p className='text-gray-400'>{project.updatedBy.name}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='mt-10 w-full bg-gray-800 text-white p-12'>
                        <TaskTable tasks={tasks} queryParams={queryParams} />
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
