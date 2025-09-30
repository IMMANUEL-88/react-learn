const BooleanTailwind = () => {
    const boolean = true;

    return <div className={`${boolean? "bg-green-600" : "bg-red-600"} text-white`}>
        Hello
    </div>
}

export default BooleanTailwind;