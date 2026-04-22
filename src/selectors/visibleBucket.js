

export const bucketFilter = (state) => {
    let users = state.user.users;
    console.log(users.filter((user) => user.userId === state.login.user_id))
    let id = (users.filter((user) => user.userId === state.login.user_id));
    let x = id[0];
    if (id.length > 0) {
        return id[0].usrid;
    }
}

export const visibleBuckets = (state) => {
    console.log("Available Buckets...", state.bucket.buckets);
    let bkts = state.bucket.buckets;
    let users = state.user.users;
    let user = state.login.user_id;
    let role = state.login.role;
    if (role !== 'SADMIN') {
        let id = (users.filter((user) => user.userId === state.login.user_id));
        let x = id[0].usrid;
        let rst = [];
        if (x > 0 && bkts.length > 0) {
            bkts.filter((acc, bkt) => {
                let bucket = bkts[bkt];
                console.log("bucket...", bucket);
                if (bucket["assignedUsers"] !== undefined) {
                    let y;
                    if (typeof bucket["assignedUsers"] === "string") {
                        y = (bucket.assignedUsers).split(",").map(e => parseInt(e));
                    } else if (Array.isArray(bucket["assignedUsers"])) {
                        y = (bucket.assignedUsers).join(",");
                    }

                    console.log("......", y);
                    console.log("......", x);
                    if (y.includes(x)) {
                        console.log("bucketid", typeof bucket.bucketid);
                        rst.push(bucket);
                    } else {

                    }
                }
                return rst;
            }, [])
        }
        console.log("processed buckets...", rst);
        return rst;
    } else {
        return state.bucket.buckets;
    }
}


export const visibleCandidates = (state) => {
    console.log("Available Buckets...", state.bucket.buckets);
    let bkts = state.bucket.buckets;
    let users = state.user.users;
    let candidates = state.candidate.candidates;
    let user = state.login.user_id;
    let role = state.login.role;
    let visibleCandidates = [];
    if (role !== 'SADMIN') {
        let id = (users.filter((user) => user.userId === state.login.user_id));
        let x = id[0].usrid;
        let rst = [];
        if (x > 0 && bkts.length > 0) {
            bkts.filter((acc, bkt) => {
                let bucket = bkts[bkt];
                console.log("bucket...", bucket);
                if (bucket["assignedUsers"] !== undefined) {
                    let y;
                    if (typeof bucket["assignedUsers"] === "string") {
                        y = (bucket.assignedUsers).split(",").map(e => parseInt(e));
                    } else if (Array.isArray(bucket["assignedUsers"])) {
                        y = (bucket.assignedUsers).join(",");
                    }

                    console.log("......", y);
                    console.log("......", x);
                    if (y.includes(x)) {
                        rst.push(bucket.bucketid);
                    } else {

                    }
                }

                return rst;
            }, [])
        }
        console.log("processed canidate...", rst);
        console.log("processed canidate...", candidates.filter((candidate) => rst.includes(candidate.bucketid) === true ));
        return candidates.filter((candidate) => rst.includes(candidate.bucketid) === true );
    } else {
        return state.bucket.buckets;
    }
}

export const assignedUsers = (state) => {

}