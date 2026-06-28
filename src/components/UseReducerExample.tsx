import { useReducer } from "react";

function UseReducerExample() {
    const initialState = {
        cart: [],
        totalQuantity: 0,
        totalPrice: 0
    };

    function reducer(state: any, action: any) {
        switch(action.type) {
            case 'ADD':
                return {
                    ...state,
                    cart: [...state.cart, action.payload],
                    totalQuantity: state.totalQuantity + 1,
                    totalPrice: state.totalPrice + action.payload.price,
                };
            case 'REMOVE':
                const newCart = state.cart.filter((_:any, i:any) => i !== action.payload);
                const removedItem = state.cart[action.payload];
                return {
                    ...state,
                    cart: newCart,
                    totalQuantity: state.totalQuantity - 1,
                    totalPrice: state.totalPrice - removedItem.price,
                };
            default:
                return state;
        }
    }

    const [state, dispatch] = useReducer(reducer, initialState);

    const addItem = (item: string, price: number) => {
        dispatch({ type: 'ADD', payload: { item, price } });
    };

    const removeItem = (index: number) => {
        dispatch({ type: 'REMOVE', payload: index });
    };

    return (
        <>
            <h1>Shopping Cart</h1>

            <button onClick={() => addItem('Item 1', 10)}>Add Item 1 (10)</button>
            <button onClick={() => addItem('Item 2', 20)}>Add Item 2 (20)</button>

            <ul>
                {state.cart.map((entry: any, index: any) => (
                    <li key={index}>
                        {entry.item} - ₹{entry.price}
                        <button onClick={() => removeItem(index)}>Remove</button>
                    </li>
                ))}
            </ul>
            <div>
                <p>Total Quantity: {state.totalQuantity}</p>
                <p>Total Price: ₹{state.totalPrice}</p>
            </div>
        </>
    );
}

export default UseReducerExample;
