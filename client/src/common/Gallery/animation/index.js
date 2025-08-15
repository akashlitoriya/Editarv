const containerVariant = {
    hidden: {
        opacity: 0,
        filter: "blur(10px)",
    },
    visible: {
        opacity: 1,
        filter: "blur(0px)",
    }
};

const itemVariant = {
    hidden: {
        opacity: 0,
        scale: 0.95,
        filter: "blur(10px)",
    },
    visible: {
        opacity: 1,
        scale: 1,
        filter: "blur(0px)",
    }
};

export { containerVariant, itemVariant };