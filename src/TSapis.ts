interface User {
    id: string,
    name: string,
    age: number,
    email: string,
    password: string,
}

// interface UpdateProps {
//     name: string,
//     age: number,
//     password: string
// }

/*
    Lets say our user is the source of truth and now if any property in there changes then we had to change it
    in UpdateProps as well, this feels little weired as this can grow more and more
    hence we can use Pick to pick the properties.
*/

type UpdateProps = Pick<User, 'name' | 'age' | 'email'>

function updateUser(UpdatedProps: UpdateProps) {
    // hit the database tp under the user
    console.log(`Name: ${UpdatedProps.name}`);
}

updateUser({
    name: "Rishabh Sharma",
    age: 22,
    email: "rishabh@gmail.com"
});

/*
    The next API is Partial,
    there can be cases where the certain properties needs to be optional, like a user might want to 
    update its name only, or email only, or both and in real world application this properties can grow more
    so we use Partial here
*/

type updatePropsOptional = Partial<UpdateProps>;

function updateUser2(UpdatedProps: updatePropsOptional) {
    // hit the database tp under the user
    console.log(`Name: ${UpdatedProps.name}`);
}

updateUser2({
    name: "Rishabh",
})

/*
    The next API is Readonly, why do we need this lets get into it 
    const a = {
        name: "Rishabh",
        age: 22
    }
    see the above object, we can easily change the name or age by doing 
    a.name = "Sharma",
    a.age = 23 
    it does not complain but it should as its a constant, when we do 
    s = "rishabh"
    s = "sharma" this complains that you cannot assign it 
    The answer is we are changing the internal values not the complete object or an array 
    we cannot do like
    a = {
        name: "sharma",
        age: 23
    }
    here it will complain we can always modify the internal values here. 
    If we do not want to change the internal values as well we use Readonly
*/

type Userdetails = {
    name: string,
    age: number
}

const user: Readonly<Userdetails> = {
    name: "Rishabh",
    age: 22
};

// user.name = "sharma";        it complains as we made the user Readonly

/*
    Let take a use case for it, so say we have an end point and an api key, now no developer changes the api key
    we can use Readonly here 
*/

interface config {
    endpoint: string,
    apikey: string,
}

const config: Readonly<config> = {
    endpoint: "https://example.com",
    apikey: "abcderfg123"
}

// config.apikey = "bcdefgh123"        // Error : Cannot assign to 'apikey' because it is a read-only property.

/*
    Let's now talk about the Record and Map
*/

// Method 1 - slightly complicated

interface userType {
    id: string,
    name: string,
}

interface userdetails {
    [key: string]: userType
}

// const Users: userdetails = {
//     "abcd1f": {
//         id: "abcd1f",
//         name: "Rishabh",
//     },
//     "abcd2f": {
//         id: "abcd2f",
//         name: "Sharma"
//     }
// }

// Method 2 - using Record
type users = Record<string, userType>;

const Users: users = {
    "abcd1f": {id: "abcd1f", name: "Rishabh"},
}

// const usermap = new Map();
const usermap = new Map<string, userType>();

usermap.set("abcd1f", {id: "abcd1f", name: "Rishabh"});
usermap.set("abcd2f", {id: "abcd2f", name: "Sharma"});

const uservalue = usermap.get("abcd2f");
console.log(uservalue);


/*
    next API is exclude
*/

type EventType = 'click' | 'scroll' | 'mousemove';
type ExcludeEvent = Exclude<EventType, 'scroll'>;

const handleEvent = (event: ExcludeEvent) => {
    console.log(`Handling event: ${event}`);
};

handleEvent('click');
// handleEvent('scroll')       // gives an error as we have excluded it 
