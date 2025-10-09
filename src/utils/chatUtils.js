export const getRandomResponse = () => {
    const botResponses = [
        "i unsderstand your question. Let me think about that ...",
        "That is a interesting point ! Here's what I know...",
        "based on my knowledge, I can tell you that...",
        "I'd be happy to help with that! Here's some information...",
        "Great question! The answer depend on several factors...",
    ];

    return botResponses[Math.floor(Math.random() * botResponses.length )];
};

export const formaTime = (data) => {
    return data.toLocaleTimeString([],  {hour:"2-digit", minute: "2-digit"});
};