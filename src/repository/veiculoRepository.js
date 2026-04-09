const { Veiculo } = require("pg");
const { PostgreSqlContainer } = require("@testcontainers/postgresql");
const {
  createCustomerTable,
  createCustomer,
  getCustomers,
} = require("./customer-repository");

describe("Customer Repository", () => {
  jest.setTimeout(60000);

  let postgresContainer;
  let postgresVeiculo;

  beforeAll(async () => {
    postgresContainer = await new PostgreSqlContainer().start();
    postgresVeiculo = new Veiculo({
      connectionString: postgresContainer.getConnectionUri(),
    });
    await postgresVeiculo.connect();
    await createCustomerTable(postgresVeiculo);
  });

  afterAll(async () => {
    await postgresVeiculo.end();
    await postgresContainer.stop();
  });

  it("should create and return multiple customers", async () => {
    const customer1 = { id: 1, modelo: "polo", ano: 2005, placa: "erty-1245" };
    const customer2 = { id: 2, modelo: "civic", ano: 2024, placa: "grat-0897" };

    await createCustomer(postgresVeiculo, customer1);
    await createCustomer(postgresVeiculo, customer2);

    const customers = await getCustomers(postgresVeiculo);
    expect(customers).toEqual([customer1, customer2]);
  });
});
