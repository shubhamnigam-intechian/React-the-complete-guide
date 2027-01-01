export default function Menu({onSelect,children}){
    return (
        <li><button onClick={onSelect}>{children}</button></li>
    );
}