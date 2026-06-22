import FriendListItem from "./FriendListItem";

export default function FriendList({ friends }) {
  return (
    <ul className="friend-list">
      {friends?.map((f, idx) => (
        <FriendListItem
          key={f.name ?? idx}
          avatar={f.avatar}
          name={f.name}
          isOnline={f.isOnline}
        />
      ))}
    </ul>
  );
}
