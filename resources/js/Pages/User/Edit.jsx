
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Head, Link, useForm } from '@inertiajs/react';
import InputLabel from '@/Components/InputLabel';
import TextInput from '@/Components/TextInput';
import InputError from '@/Components/InputError';
import TextArea from '@/Components/TextArea';
import SelectInput from '@/Components/SelectInput';
import { Button } from '@headlessui/react';


export default function Edit({ auth, user }) {

    const { data, setData, put, errors } = useForm({
        name: user.name || '',
        email: user.email || '',
        password: '',
        password_confirmation: '',
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put(route('user.update', { user: user.id }));
    }
    return (
        <AuthenticatedLayout
            header={
                <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                    Edit User {user.name}
                </h2>
            }
        >
            <Head title="Edit User" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg dark:bg-gray-800">
                        <div className="p-6 text-gray-900 dark:text-gray-100">
                            <div className="container mx-auto p-4">
                                <form onSubmit={handleSubmit}>
                                    <div>
                                        <InputLabel
                                            htmlFor='User_name'
                                            value='user name'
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
                                            htmlFor='User_email'
                                            value='user email'
                                        />
                                        <TextInput
                                            className='w-full'
                                            id='email'
                                            type='email'
                                            name='email'
                                            value={data.email}
                                            onChange={e => setData('email', e.target.value)}
                                        />
                                        <InputError message={errors.email} className='mt-2' />
                                    </div>
                                    <div>
                                        <InputLabel
                                            htmlFor='User_password'
                                            value='user password'
                                        />
                                        <TextInput
                                            className='w-full'
                                            id='due_date'
                                            type='password'
                                            name='password'
                                            onChange={e => setData('password', e.target.value)}
                                        />
                                        <InputError message={errors.password} className='mt-2' />
                                    </div>
                                    <div>
                                        <InputLabel
                                            htmlFor='User_password_confirmation'
                                            value='confirm password'
                                        />
                                        <TextInput
                                            className='w-full'
                                            id='password_confirmation'
                                            type='password'
                                            name='password_confirmation'
                                            onChange={e => setData('password_confirmation', e.target.value)}
                                        />
                                        <InputError message={errors.password_confirmation} className='mt-2' />
                                    </div>
                                    <div className=' mt-4 flex gap-2 justify-end'>
                                        <Link href={route('user.index')} className='bg-gray-500 text-white p-2 rounded-lg'>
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
