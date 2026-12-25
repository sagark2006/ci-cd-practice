
const request = require("supertest");
const app = require("../src/app");

describe("FlowCI Application Tests", () => {

    test("Homepage should load successfully", async () => {

        const response = await request(app).get("/");

        expect(response.status).toBe(200);

        expect(response.text).toContain(
            "Build faster."
        );

    });

    test("Health API should return success", async () => {

        const response = await request(app)
            .get("/api/health");

        expect(response.status).toBe(200);

        expect(response.body.success).toBe(true);

    });

    test("About API should return project information", async () => {

        const response = await request(app)
            .get("/api/about");

        expect(response.status).toBe(200);

        expect(response.body.project).toBe("FlowCI");

    });

});


// const request = require("supertest");
// const app = require("../src/app");

// describe("CI/CD Application Tests", () => {

//     test("Home API should work", async () => {

//         const response = await request(app).get("/");

//         expect(response.status).toBe(200);

//         expect(response.text).toBe(
//             "Welcome to CI/CD Learning project!"
//         );

//     });

//     test("Health API should return success", async () => {

//         const response = await request(app)
//             .get("/api/health");

//         expect(response.status).toBe(200);

//         expect(response.body.success).toBe(true);

//     });

//     test("About API should return project information", async () => {

//         const response = await request(app)
//             .get("/api/about");

//         expect(response.body.technology).toBe(
//             "Node.js + Express"
//         );

//     });

// });