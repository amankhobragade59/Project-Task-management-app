
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import TextArea from '@/Components/TextArea';
import SelectInput from '@/Components/SelectInput';
import { Button } from '@headlessui/react';

export default function Create({ auth, queryParams,projects,users }) {

    const { data, setData, post, errors, reset } = useForm({
        image: '',
        name: '',
        status: '',
        priority: '',
        description: '',
        due_date: '',
        assigned_user_id:'',
        project_id:''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('task.store'));
    }
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                    Create New Task
                </h2>
            }
        >
            <Head title="New Task" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg dark:bg-gray-800">
                        <div className="p-6 text-gray-900 dark:text-gray-100">
                            <div className="container mx-auto p-4">
                                <form onSubmit={handleSubmit}>
                                    <div>
                                        <InputLabel
                                            htmlFor='Task_image_path'
                                            value='task Image'
                                        />
                                        <TextInput
                                            className='w-full'
                                            id='Task_image_path'
                                            type='file'
                                            name='image'
                                            value={data.image}
                                            onChange={e => setData('image', e.target.value)}
                                        />
                                        <InputError message={errors.image} className='mt-2' />
                                    </div>
                                    <div>
                                        <InputLabel
                                            htmlFor='Task_image_path'
                                            value='task name'
                                        />
                                        <TextInput
                                            id='text'
                                            className='w-full'
                                            type='text'
                                            name='name'
                                            value={data.name}
                                            onChange={e => setData('name', e.target.value)}
                                        />
                                        <InputError message={errors.name} className='mt-2' />
                                    </div>
                                    <div>
                                        <InputLabel
                                            htmlFor='task description'
                                            value='task description'
                                        />
                                        <TextArea
                                            id='description'
                                            className='w-full'
                                            name='description'
                                            value={data.description}
                                            onChange={e => setData('description', e.target.value)}
                                        />

                                        <InputError message={errors.description} className='mt-2' />
                                    </div>
                                    <div>
                                        <InputLabel
                                            htmlFor='Task_due_date'
                                            value='task Deadline'
                                        />
                                        <TextInput
                                            className='w-full'
                                            id='due_date'
                                            type='date'
                                            name='due_date'
                                            value={data.due_date}
                                            onChange={e => setData('due_date', e.target.value)}
                                        />
                                        <InputError message={errors.due_date} className='mt-2' />
                                    </div>
                                    <div>
                                        <InputLabel
                                            htmlFor='Task_status'
                                            value='task status'
                                        />
                                        <SelectInput
                                            id='status'
                                            className='w-full'
                                            name='status'
                                            value={data.status}
                                            onChange={e => setData('status', e.target.value)}
                                        >
                                            <option value=""></option>
                                            <option value="pending">pending</option>
                                            <option value="in_progress">in progress</option>
                                            <option value="completed">complete</option>
                                        </SelectInput>
                                        <InputError message={errors.status} className='mt-2' />
                                    </div>
                                    <div>
                                        <InputLabel
                                            htmlFor='Task_priority'
                                            value='task priority'
                                        />
                                        <SelectInput
                                            id='priority'
                                            className='w-full'
                                            name='priority'
                                            value={data.status}
                                            onChange={e => setData('priority', e.target.value)}
                                        >
                                            <option value=""></option>
                                            <option value="low">Low</option>
                                            <option value="medium">Medium</option>
                                            <option value="high">High</option>
                                        </SelectInput>
                                        <InputError message={errors.priority} className='mt-2' />
                                    </div>
                                    <div>
                                        <InputLabel
                                            htmlFor='Task_priority'
                                            value='task User'
                                        />
                                        <SelectInput
                                            id='assigned_user_id'
                                            className='w-full'
                                            name='assigned_user_id'
                                            value={data.assigned_user_id}
                                            onChange={e => setData('assigned_user_id', e.target.value)}
                                        >
                                            <option value=""></option>
                                            {users.data.map((user)=>(
                                                <option key={user.id} value={user.id}>{user.name}</option>
                                            ))}
                                        </SelectInput>
                                        <InputError message={errors.assigned_user_id} className='mt-2' />
                                    </div>
                                    <div>
                                        <InputLabel
                                            htmlFor='project id'
                                            value='project id'
                                        />
                                        <SelectInput
                                            id='project_id'
                                            className='w-full'
                                            name='project_id'
                                            value={data.project_id}
                                            onChange={e => setData('project_id', e.target.value)}
                                        >
                                            <option value=" "></option>
                                            {projects.data.map((project)=>(
                                                <option key={project.id} value={project.id}>{project.name}</option>
                                            ))}
                                        </SelectInput>
                                        <InputError message={errors.project_id} className='mt-2' />
                                    </div>
                                    <div className=' mt-4 flex gap-2 justify-end'>
                                        <Link href={route('task.index')} className='bg-gray-500 text-white p-2 rounded-lg'>
                                            Cancle
                                        </Link>
                                        <Button type='submit' className='bg-emerald-700 text-emerald-300 p-2 rounded-lg'>Submit</Button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
