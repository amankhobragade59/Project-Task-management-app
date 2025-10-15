
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, router } from '@inertiajs/react';
import TaskTable from './TaskTable';

export default function Index({ auth, tasks,success,task, queryParams = null }) {
    return (

        <AuthenticatedLayout
            header={
                <div className='flex items-center justify-between'>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                        Tasks
                    </h2>
                    <Link href={route('task.create')} className='bg-green-700 text-white rounded-md p-3'>Add New</Link>
                </div>
            }
        >
            <Head title="Tasks" />
            <div className="py-12">
                {success && 
                            <div className='bg-emerald-400 text-emerald-900'>
                                {success}
                            </div>
                            }
<pre>{JSON.stringify(task)}</pre>

                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg dark:bg-gray-800">
                        <div className="p-6 text-gray-900 dark:text-gray-100">
                            <div className="container mx-auto p-4">
                                <TaskTable tasks={tasks} queryParams={queryParams}/>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
