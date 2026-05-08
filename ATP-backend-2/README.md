1.generate package.json
2.create express server
3.instal mongoose and connect to mongodb server
        REST API ---Mongodb native driver ->DB server
        REST API ---Mongoose ODM tool ->DB server
        ODM tool-js object will be mapped to mongodb document
        (object document mapping)
4.Build USER REST API(here user its self is resource)
     -create User
     -Read all users
     -read a user by id
     -update user by id
     -delete a user by id
5.Create Schema(structure of the document) and Model of Resource(User)
6.create User APIS and define Routes
HANDLING ERRORS IN APIs


=>Handling unvailable resources(by printinf status code)
=>Validators during update(VALIDATORS ONLY WORK WHEN WE CREATE OBJECTS)
=>Hashing password(HERE 'hello' is coverted to shdjs32668487934 & we cant get back that 'hello' back)(brcyptjs module in node js)
=>Unique fields(unique is not a validator,it is an OPTION UNIQUE OPTION ONLY APPLICABALE ONLY ON THE EMPTY COLLECTIO)
=>Refined version of error handling middleware

USER AUTHENTICATION: (login)
-Submit credentials and get token
   req -public routes(by anyone)
  req-->middleware(token verification)--->protected routes(by authenticated user)

xss
csr    cross site scripting is not possible if we store in http only cookie
GET request can be done in browser but not all other 3

Make the following routes protected
    -Read Users & products
    -Read User & Product by id
    -Update User & Product
    -Delete User & Product

    for the same origin request
    CROSS ORIGIN v/s SAME ORIGIN
    cross origin request means ,when the client and server application are running in different domains
    same origin request means the client also running on the same domain of the server 
    cookiees will send along with request automatically in same origin request.but for cross origin request,the token should be explicitly included to the request
   























































































































