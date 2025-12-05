import clsx from 'clsx';

const Card = ({ children, className, ...props }) => {
    return (
        <div
            className={clsx(
                'rounded-xl bg-white border border-gray-100 shadow-sm',
                className
            )}
            {...props}
        >
            {children}
        </div>
    );
};

export default Card;
