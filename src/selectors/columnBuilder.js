

export const columnGenerator = (state) => {
    let intern = state.intern.interns;
    let columns = []
    if (intern.length > 0) {
        console.log("intern...**************************", intern[0]);
        Object.keys(intern[0]).map((e) => columns.push({
            "Header": e,
            "accessor": e
        })
        )
    }
    console.log("Final Output...",columns);
    return columns;
}