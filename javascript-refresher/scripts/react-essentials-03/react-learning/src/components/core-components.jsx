function CoreComponent(props){
    return (
        <li>
            <h3>{props.title}</h3>
            <p>{props.publisher}</p>
            <p>{props.address}</p>
        </li>
    );
}

export default CoreComponent;