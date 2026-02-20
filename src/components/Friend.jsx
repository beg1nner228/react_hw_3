function Friend({ avatar, name, isOnline }) {
  return (
      <li className="item">
        <span className={`status ${isOnline ? 'online' : 'offline'}`} />
        <img className="avatar" src={avatar} alt="User avatar" width="48" />
        <p className="name">{name}</p>
      </li>    
  )
}

export default Friend;