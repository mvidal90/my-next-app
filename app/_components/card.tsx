import Counter from "./counter";

interface CardProps {
    id: number;
    title: string;
    description: string;
    imageUrl: string;
    price: number;
}

const Card = ({
    id,
    title,
    description,
    imageUrl,
    price
} : CardProps ) => {
    return (
        <div className="bg-gray-900 rounded-lg shadow-md overflow-hidden p-4">
            <div className="flex justify-between items-center">
                <div className="flex justify-center items-center gap-4">
                    <img src={imageUrl} alt={title} className="h-12 w-12 object-cover mb-4" />
                    <div>
                        <h3 className="text-xl font-semibold mb-2">{title}</h3>
                        <p className="text-gray-400 mb-4">{description}</p>
                    </div>
                </div>
                <div className="text-lg font-bold">${price.toFixed(2)}</div>
            </div>
            <hr className="border-t border-gray-200" />
            <div className="flex justify-end mt-4">
                <Counter id={id} />
            </div>
        </div>
    )
}

export default Card