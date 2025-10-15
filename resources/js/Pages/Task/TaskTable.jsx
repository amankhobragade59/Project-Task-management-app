import Pagination from '@/Components/Pagination';
import SelectInput from '@/Components/SelectInput';
import TextInput from '@/Components/TextInput';
import { Link,router} from '@inertiajs/react';
import { Button } from '@headlessui/react';

export default function TaskTable({ tasks, queryParams=null }) {
    queryParams = queryParams || {};
    const searchFieldChanged = (name, value) => {
            if (value) {
                queryParams[name] = value;
            }
            else {
                delete queryParams[name];
            }
    
            router.get(route('task.index'), queryParams);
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
            router.get(route('task.index'), queryParams);
        }

        const handleDelete = (task)=>{
        if(!confirm('Are u sure')){
            return;
        }
        router.delete(route('task.destroy', task.id));

    }
    return (
        <>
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
                                    placeholder='Task name'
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
                        {tasks.data.map((task) => (
                            <tr key={task.id} className="border-t">
                                <td className="px-4 py-2">{task.id}</td>
                                <td className="px-4 py-2">{task.name}</td>
                                <td className="px-4 py-2 h-24 overflow-auto">{task.description}</td>
                                <td className="px-4 py-2 capitalize">{task.status}</td>
                                
                                <td className=" flex flex-col text-nowrap  gap-2 text-center items-center px-4 py-2">
                                    <Link href={route('task.edit', task.id)} className="px-4 py-2 bg-blue-500 text-black font-semibold rounded-lg shadow hover:shadow-md transition duration-200">
                                        Edit
                                    </Link>
                                    <Button onClick={e => handleDelete(task)} type="button" className="px-4 py-2 bg-red-600 text-black font-semibold rounded-lg shadow hover:shadow-md transition duration-200">
                                        Delete
                                    </Button>
                                    <Link href={route('task.show', task.id)} className="px-4 py-2 bg-gray-600 text-black font-semibold rounded-lg shadow  hover:shadow-md transition duration-200">
                                        View
                                    </Link>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
            {/* Pagination */}
            <Pagination links={tasks.meta.links} />
        </>
    )
}