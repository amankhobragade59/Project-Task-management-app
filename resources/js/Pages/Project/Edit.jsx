
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link,router, useForm } from '@inertiajs/react';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import TextArea from '@/Components/TextArea';
import SelectInput from '@/Components/SelectInput';
import { Button } from '@headlessui/react';


export default function Edit({ auth, project }) {

    const { data, setData, put, errors } = useForm({
        name: project.name || '',
        status: project.status || '',
        description: project.description || '',
        due_date: project.due_date || '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route('project.update', { project: project.id }));
    }
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                    Edit Project {project.name}
                </h2>
            }
        >
            <Head title="Edit Project" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg dark:bg-gray-800">
                        <div className="p-6 text-gray-900 dark:text-gray-100">
                            <div className="container mx-auto p-4">
                                <form onSubmit={handleSubmit}>
                                   
                                    <div>
                                        <InputLabel
                                            htmlFor='Project_image_path'
                                            value='project name'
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
                                            htmlFor='project description'
                                            value='project description'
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
                                            htmlFor='Project_due_date'
                                            value='project Deadline'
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
                                            htmlFor='Project_status'
                                            value='project status'
                                        />
                                        <SelectInput
                                            id='status'
                                            className='w-full'
                                            name='status'
                                            value={data.status}
                                            onChange={e => setData('status', e.target.value)}
                                        >
                                            <option value=""></option>
                                            <option value="pending">Pending</option>
                                            <option value="in_progress">In Progress</option>
                                            <option value="completed">Completed</option>
                                        </SelectInput>
                                        <InputError message={errors.due_date} className='mt-2' />
                                    </div>
                                    <div className=' mt-4 flex gap-2 justify-end'>
                                        <Link href={route('project.index')} className='bg-gray-500 text-white p-2 rounded-lg'>
                                            Cancle
                                        </Link>
                                        <Button type='submit' className='bg-emerald-700 text-emerald-300 p-2 rounded-lg'>Submit</Button>
                                    </div>
                                </form>
                                <pre>{JSON.stringify(data,undefined,2)}</pre>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
