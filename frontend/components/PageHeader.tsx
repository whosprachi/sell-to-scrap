type PageHeaderProps={
    title:string;
    subtitle?:string;
};

export default function PageHeader({
    title,
    subtitle,
}:PageHeaderProps){
    return(
        <header className="mb-6">
            <h1 className="text-3xl font-bold">
                {title}
            </h1>
            {subtitle && (
                <p className="mt-2 text-gray-600">
                    {subtitle}
                </p>
            )}

        </header>
    );
}