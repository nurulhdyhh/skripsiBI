<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        User::create([
            'name' => 'Nurul',
            'email' => 'nurul@gmail.com',
            'password' => Hash::make('123456'),
        ]);
    }
}