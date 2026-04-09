const { Acessorio } = require("pg");
const { PostgreSqlContainer } = require("@testcontainers/postgresql");
const {
  createCustomerTable,
  createCustomer,
  getCustomers,
} = require("./customer-repository");

describe("Customer Repository", () => {
  jest.setTimeout(60000);

  let postgresContainer;
  let postgresAcessorio;

  beforeAll(async () => {
    postgresContainer = await new PostgreSqlContainer().start();
    postgresAcessorio = new Acessorio({
      connectionString: postgresContainer.getConnectionUri(),
    });
    await postgresAcessorio.connect();
    await createCustomerTable(postgresAcessorio);
  });

  afterAll(async () => {
    await postgresAcessorio.end();
    await postgresContainer.stop();
  });

  it("should create and return multiple customers", async () => {
    const customer1 = { id: 1, nome: "motor" };
    const customer2 = { id: 2, nome: "farol" };

    await createCustomer(postgresAcessorio, customer1);
    await createCustomer(postgresAcessorio, customer2);

    const customers = await getCustomers(postgresAcessorio);
    expect(customers).toEqual([customer1, customer2]);
  });
});
