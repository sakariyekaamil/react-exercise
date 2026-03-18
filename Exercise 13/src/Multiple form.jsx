import React, { useReducer } from "react";

const MultiStepForm = () => {
    const initialState = {
        step: 1,
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
    };

    const reducer = (state, action) => {
        switch (action.type) {
            case "UPDATE_FIELD":
                return {
                    ...state,
                    [action.field]: action.value,
                };

            case "NEXT_STEP":
                return {
                    ...state,
                    step: state.step + 1,
                };

            case "PREV_STEP":
                return {
                    ...state,
                    step: state.step - 1,
                };

            case "RESET_FORM":
                return initialState;

            default:
                return state;
        }
    };

    const [state, dispatch] = useReducer(reducer, initialState);

    return (
        <div style={{ width: "300px", margin: "40px auto", textAlign: "center" }}>
            <h2>Multi-Step Form</h2>

            {/* Step 1 */}
            {state.step === 1 && (
                <div>
                    <h3>Profile</h3>

                    <input
                        type="text"
                        placeholder="First Name"
                        value={state.firstName}
                        onChange={(e) =>
                            dispatch({
                                type: "UPDATE_FIELD",
                                field: "firstName",
                                value: e.target.value,
                            })
                        }
                    />

                    <br /><br />

                    <input
                        type="text"
                        placeholder="Last Name"
                        value={state.lastName}
                        onChange={(e) =>
                            dispatch({
                                type: "UPDATE_FIELD",
                                field: "lastName",
                                value: e.target.value,
                            })
                        }
                    />

                    <br /><br />

                    <button onClick={() => dispatch({ type: "NEXT_STEP" })}>
                        Next
                    </button>
                </div>
            )}

            {/* Step 2 */}
            {state.step === 2 && (
                <div>
                    <h3>Contact</h3>

                    <input
                        type="email"
                        placeholder="Email"
                        value={state.email}
                        onChange={(e) =>
                            dispatch({
                                type: "UPDATE_FIELD",
                                field: "email",
                                value: e.target.value,
                            })
                        }
                    />

                    <br /><br />

                    <input
                        type="text"
                        placeholder="Phone"
                        value={state.phone}
                        onChange={(e) =>
                            dispatch({
                                type: "UPDATE_FIELD",
                                field: "phone",
                                value: e.target.value,
                            })
                        }
                    />

                    <br /><br />

                    <button onClick={() => dispatch({ type: "PREV_STEP" })}>
                        Back
                    </button>

                    <button onClick={() => dispatch({ type: "NEXT_STEP" })}>
                        Next
                    </button>
                </div>
            )}

            {/* Step 3 */}
            {state.step === 3 && (
                <div>
                    <h3>Review</h3>

                    <p>First Name: {state.firstName}</p>
                    <p>Last Name: {state.lastName}</p>
                    <p>Email: {state.email}</p>
                    <p>Phone: {state.phone}</p>

                    <button onClick={() => dispatch({ type: "PREV_STEP" })}>
                        Edit
                    </button>

                    <button
                        onClick={() => {
                            alert("Form Submitted!");
                            dispatch({ type: "RESET_FORM" });
                        }}
                    >
                        Confirm
                    </button>
                </div>
            )}
        </div>
    );
};

export default MultiStepForm;