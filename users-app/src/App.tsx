import { useState } from 'react';
import { UserCard } from './components/UserCard';
import type { User, Gender } from './types/User';
import './App.css';

const usersRaw: User[] = [
    {
        id: 1,
        firstName: 'Oleg',
        lastName: 'Bondarenko',
        gender: 'male',
        age: 20,
        position: 'Frontend Dev',
        photo: 'https://i.pravatar.cc/150?img=11',
        hobbies: ['Cycling', 'Gaming'],
    },
    {
        id: 2,
        firstName: 'Maria',
        lastName: 'Kovalenko',
        gender: 'female',
        age: 17,
        position: 'Student',
        photo: 'https://i.pravatar.cc/150?img=5',
        hobbies: ['Drawing'],
    },
    {
        id: 3,
        firstName: 'Alex',
        lastName: 'Shevchenko',
        gender: 'male',
        age: 25,
        position: 'Backend Dev',
        photo: 'https://i.pravatar.cc/150?img=12',
        hobbies: ['Hiking', 'Anime'],
    },
    {
        id: 4,
        firstName: 'Anna',
        lastName: 'Melnyk',
        gender: 'female',
        age: 30,
        position: 'PM',
        photo: 'https://i.pravatar.cc/150?img=9',
        hobbies: ['Yoga', 'Reading'],
    },
    {
        id: 5,
        firstName: 'Dmytro',
        lastName: 'Tkachenko',
        gender: 'male',
        age: 16,
        position: 'Intern',
        photo: 'https://i.pravatar.cc/150?img=8',
        hobbies: ['Skateboarding'],
    },
    {
        id: 6,
        firstName: 'Olena',
        lastName: 'Boyko',
        gender: 'female',
        age: 22,
        position: 'QA Engineer',
        photo: 'https://i.pravatar.cc/150?img=1',
        hobbies: ['Traveling', 'Photography'],
    },
    {
        id: 7,
        firstName: 'Ivan',
        lastName: 'Moroz',
        gender: 'male',
        age: 40,
        position: 'CTO',
        photo: 'https://i.pravatar.cc/150?img=68',
        hobbies: ['Fishing', 'Cooking'],
    },
    {
        id: 8,
        firstName: 'Yulia',
        lastName: 'Savchenko',
        gender: 'female',
        age: 27,
        position: 'Designer',
        photo: 'https://i.pravatar.cc/150?img=47',
        hobbies: ['Ceramics'],
    },
    {
        id: 9,
        firstName: 'Maksym',
        lastName: 'Rudenko',
        gender: 'male',
        age: 33,
        position: 'DevOps',
        photo: 'https://i.pravatar.cc/150?img=53',
        hobbies: ['Biking'],
    },
    {
        id: 10,
        firstName: 'Svitlana',
        lastName: 'Kravchuk',
        gender: 'female',
        age: 19,
        position: 'SMM',
        photo: 'https://i.pravatar.cc/150?img=32',
        hobbies: ['Blogging', 'Makeup'],
    },
];

function App() {
    const [filter, setFilter] = useState<'all' | Gender | 'void'>('all');

    const filteredUsers = usersRaw.filter((user) => {
        if (filter === 'all') return true;
        return user.gender === filter;
    });

    return (
        <div className="app-container">
            <h1 style={{ textAlign: 'center' }}>React User Directory</h1>

            <div className="toolbar">
                <button
                    className={filter === 'all' ? 'active' : ''}
                    onClick={() => setFilter('all')}
                >
                    All
                </button>
                <button
                    className={filter === 'male' ? 'active' : ''}
                    onClick={() => setFilter('male')}
                >
                    Male ♂
                </button>
                <button
                    className={filter === 'female' ? 'active' : ''}
                    onClick={() => setFilter('female')}
                >
                    Female ♀
                </button>
                <button
                    className={filter === 'void' ? 'active' : ''}
                    onClick={() => setFilter('void')}
                >
                    Void list (for testing)
                </button>
            </div>

            {filteredUsers.length > 0 ? (
                <div className="user-grid">
                    {filteredUsers.map((user) => (
                        <UserCard key={user.id} user={user} />
                    ))}
                </div>
            ) : (
                <div className="empty-state">The user list is empty 🏜️</div>
            )}
        </div>
    );
}

export default App;
