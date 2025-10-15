import Pagination from '@/Components/Pagination';
import SelectInput from '@/Components/SelectInput';
import TextInput from '@/Components/TextInput';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import { Button } from '@headlessui/react';
import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

export default function Index({ auth, projects, queryParams = null,success }) {
    queryParams = queryParams || {};
    const searchFieldChanged = (name, value) => {
        if (value) {
            queryParams[name] = value;
        }
        else {
            delete queryParams[name];
        }

        router.get(route('project.index'), queryParams);
    }

    const onKeyPress = (name, e) => {
        if (e.key !== 'Enter') return;
        searchFieldChanged(name, e.target.value);
    }

    const sortChanged = (name) => {
        if (name === queryParams.sort_field) {
            if (queryParams.sort_direction === 'asc') {
                queryParams.sort_direction = 'desc';
            } else {
                queryParams.sort_direction = 'asc'
            }
        } else {
            queryParams.sort_field = name;
            queryParams.sort_direction = 'asc';
        }
        router.get(route('project.index'), queryParams);

    }

    const handleDelete = (project)=>{
        if(!confirm('Are u sure')){
            return;
        }
        router.delete(route('project.destroy', project.id));

    }

    return (

        <AuthenticatedLayout
            header={
                <div className='flex items-center justify-between'>
                    <h2 className="text-xl font-semibold leading-tight text-gray-800 dark:text-gray-200">
                        Projects
                    </h2>
                    <Link href={route('project.create')} className='bg-green-700 text-white rounded-md p-3'>Add New</Link>
                </div>
            }
        >
            <Head title="Projects" />

            <div className="py-12">
                <div className="mx-auto max-w-7xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg dark:bg-gray-800">
                        <div className="p-6 text-gray-900 dark:text-gray-100">
                            {success && 
                            <div className='bg-emerald-400 text-emerald-900'>
                                {success}
                            </div>
                            }
                            <div className="container mx-auto p-4">
                                <div className='overflow-auto'>
                                    <table className="min-w-full bg-zinc-800 border border-gray-200 rounded-lg overflow-hidden">
                                        <thead className="bg-gray-800">
                                            <tr>
                                                <th onClick={e => sortChanged('id')} className="px-4 py-2 text-left">ID</th>
                                                <th onClick={e => sortChanged('name')} className="px-4 py-2 text-left">Name
                                                </th>
                                                <th className="px-4 py-2 text-left">Description</th>
                                                <th className="px-4 py-2 text-left">Status</th>
                                                <th className="px-4 py-2 text-left">Action</th>
                                            </tr>
                                        </thead>
                                        <thead className="bg-gray-800">
                                            <tr>
                                                <th className="px-4 py-2 text-left"></th>
                                                <th className="px-4 py-2 text-left">
                                                    <TextInput
                                                        defaultValue={queryParams.name}
                                                        placeholder='project name'
                                                        onBlur={e => searchFieldChanged('name', e.target.value)}
                                                        onKeyPress={e => onKeyPress('name', e)}
                                                    />
                                                </th>
                                                <th className="px-4 py-2 text-left"></th>
                                                <th className="px-4 py-2 text-left">
                                                    <SelectInput
                                                        defaultValue={queryParams.status}
                                                        onChange={e => searchFieldChanged('status', e.target.value)}
                                                    >
                                                        <option value="">select status</option>
                                                        <option value="pending">Pending</option>
                                                        <option value="in_progress">In progress</option>
                                                        <option value="completed">Completed</option>
                                                    </SelectInput>
                                                </th>
                                                <th className="px-4 py-2 text-left">Action</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {projects.data.map((project) => (
                                                <tr key={project.id} className="border-t">
                                                    <td className="px-4 py-2">{project.id}</td>
                                                    <td className="px-4 py-2 hover:underline cursor-pointer">
                                                        <Link href={route('project.show', project.id)} >
                                                            {project.name}
                                                        </Link>
                                                    </td>
                                                    <td className="px-4 py-2 h-24 overflow-auto">{project.description}</td>
                                                    <td className="px-4 py-2 capitalize">{project.status}</td>
                                                    <td className=" flex flex-col  gap-2 text-center items-center px-4 py-2">
                                                        <Link href={route('project.edit', project.id)} className="px-4 py-2 bg-blue-500 text-white font-semibold rounded-lg shadow hover:shadow-md transition duration-200">
                                                            Edit
                                                        </Link>
                                                        <Button onClick={e => handleDelete(project)} className="px-4 py-2 bg-red-600 text-white font-semibold rounded-lg shadow hover:shadow-md transition duration-200">
                                                            Delete
                                                        </Button>
                                                        <Link href={route('project.show', project.id)} className="px-4 py-2 bg-gray-600 text-white font-semibold rounded-lg shadow  hover:shadow-md transition duration-200">
                                                            View
                                                        </Link>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>

                                {/* Pagination */}
                                <Pagination links={projects.meta.links} />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
