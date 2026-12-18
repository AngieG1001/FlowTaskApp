export default function EmptyState({
    src,
    title,
    description,
    buttonText
}) {
    return (
        <div className="empty-state">
            <img src={src} alt="" />

            <h2>{title}</h2>

            <p>{description}</p>

            <button type="button" className="primary">
                {buttonText}
            </button>
        </div>
    );
}