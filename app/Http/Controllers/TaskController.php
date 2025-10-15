<?php

namespace App\Http\Controllers;

use App\Models\Task;
use App\Models\Project;
use App\Models\User;
use App\Http\Controllers\Controller;
use App\Http\Requests\StoreTaskRequest;
use App\Http\Requests\UpdateTaskRequest;
use App\Http\Resources\TaskResource;
use App\Http\Resources\ProjectResource;
use App\Http\Resources\UserResource;
use Illuminate\support\Facades\Auth;
class TaskController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $query = Task::query();
        $sortField = request('sort_field','created_at');
        $sortDirection = request('sort_direction','desc');
        if(request('name')){
            $query->where('name','like','%'.request('name').'%');
        }
        if(request('status')){
            $query->where('status',request('status'));
        }
        $tasks = $query->orderBy($sortField,$sortDirection)
                          ->paginate(5)->onEachSide(1);
        return inertia('Task/Index',[
            'tasks'=>TaskResource::collection($tasks),
            'queryParams'=>request()->query()?:null,
            'success'=>session('success')
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $projects = Project::all();
        $users = User::all();
        return inertia('Task/Create',[
            'projects' => ProjectResource::collection($projects),
            'users' => UserResource::collection($users),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreTaskRequest $request)
    {
        $data = $request->validated();
        $data['created_by']=Auth::id();
        $data['updated_by']=Auth::id();
        $task=Task::create($data);
        return to_route('task.index')->with('success','new task added')->with('task',$task);
    }

    /**
     * Display the specified resource.
     */
    public function show(Task $task)
    {
        // dd($task->toArray());
        return inertia('Task/Show',[
            'task'=> new TaskResource($task)
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Task $task)
    {
        $projects = Project::all();
        $users = User::all();
        return inertia('Task/Edit',[
            'task'=> new TaskResource($task),
            'projects' => ProjectResource::collection($projects),
            'users' => UserResource::collection($users),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateTaskRequest $request, Task $task)
    {
        $data = $request->validated();
        $data['updated_by']=Auth::id();
        $task->update($data);
        return to_route('task.index')->with('success',' task updated');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Task $task)
    {
        $task->delete(); 
        return to_route('task.index')->with('success','task deleted');
    }

    public function myTask()
    {
        $user = auth()->user();
        $query = Task::query()->where('assigned_user_id',$user->id);
        $sortField = request('sort_field','created_at');
        $sortDirection = request('sort_direction','desc');
        if(request('name')){
            $query->where('name','like','%'.request('name').'%');
        }
        if(request('status')){
            $query->where('status',request('status'));
        }
        $tasks = $query->orderBy($sortField,$sortDirection)
                          ->paginate(5)->onEachSide(1);
        return inertia('Task/Index',[
            'tasks'=>TaskResource::collection($tasks),
            'queryParams'=>request()->query()?:null,
            'success'=>session('success')
        ]);
    }
}
