const Links = (props) => {

    return (
        <>
            {props.linkArray.map(link => (
                <li key={link.id} className={`${props.liStyles}`}>
                    <a href="#" className="link" style={{ whiteSpace: "pre-line" }}>{link.title}</a>
                </li>
            ))}
        </>
    )
}

export default Links