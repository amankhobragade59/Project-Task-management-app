import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head } from '@inertiajs/react';

export default function Dashboard({ totalPendingTask, myPendingTask, totalInProgressTask, myInProgressTask, totalCompletedTask, myCompletedTask, activeTasks }) {
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                    Dashboard
                </h2>
            }
        >
            <Head title="Dashboard" />

            <div className="py-12 w-full">
                <div className="flex gap-2 mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg dark:bg-gray-800">
                        <div className="p-6 text-gray-900 dark:text-gray-100">
                            <h1>Pending tasks</h1>
                            {myPendingTask}/{totalPendingTask}
                        </div>
                    </div>
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg dark:bg-gray-800">
                        <div className="p-6 text-gray-900 dark:text-gray-100">
                            <h1>In progress tasks</h1>
                            {myInProgressTask}/{totalInProgressTask}

                        </div>
                    </div>
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg dark:bg-gray-800">
                        <div className="p-6 text-gray-900 dark:text-gray-100">
                            <h1>completed tasks</h1>
                            {myCompletedTask}/{totalCompletedTask}
                        </div>
                    </div>
                </div>
            </div>
            <div className="flex mt-4 gap-2 mx-auto max-w-7xl sm:px-6 lg:px-8">
                <div className="w-full  overflow-hidden bg-white shadow-sm sm:rounded-lg p-2 pb-5 dark:bg-gray-800">
                    <div className="p-6 text-gray-900 dark:text-gray-100">
                        <h1>Active tasks</h1>
                    </div>
                    {/* <pre>{JSON.stringify(activeTasks, null, 2)}</pre> */}

                    <div>
                        <table className='bg-zinc-900 p-3 text-white text-center'>
                            <thead className='bg-zinc-600'>
                                <tr>
                                    <th>id</th>
                                    <th>name</th>
                                    <th>status</th>
                                    <th>Assigned user</th>
                                </tr>
                            </thead>
                            <tbody>
                                {activeTasks.data.map((task) => (
                                    <tr key={task.id} className='border bottom-2'>
                                        <td>
                                            {task.id}
                                        </td>
                                        <td>
                                            {task.name}
                                        </td>
                                        <td>
                                            {task.status}
                                        </td>
                                        <td>
                                            {task.assignedUser.name}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
