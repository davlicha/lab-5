import type { User } from '../types/User';
import './UserCard.css';

interface UserCardProps {
    user: User;
}

export const UserCard = ({ user }: UserCardProps) => {
    const cardClassName = `user-card ${user.age >= 18 ? 'user-card--adult' : ''}`;

    return (
        <div className={cardClassName}>
            <img
                src={user.photo}
                alt={`${user.firstName} ${user.lastName}`}
                className="user-card__photo"
            />

            <div className="user-card__info">
                <h3>
                    {user.firstName} {user.lastName}
                </h3>
                <p>
                    <strong>Position:</strong> {user.position}
                </p>
                <p>
                    <strong>Gender:</strong> {user.gender}
                </p>

                {user.age > 18 && (
                    <p>
                        <strong>Age:</strong> {user.age}
                    </p>
                )}

                <div className="user-card__hobbies">
                    <strong>Hobbies:</strong>
                    <ul>
                        {user.hobbies.map((hobby, index) => (
                            <li key={index}>{hobby}</li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
};
