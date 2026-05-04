import './App.css';
import Tabs from './Tabs';
import OrderGetByIdTab from "./order/OrderGetByIdTab";
import OrderTotalPriceTab from "./order/OrderTotalPriceTab";
import GetAllOrdersTab from "./order/GetAllOrdersTab";
import CreateOrderTab from "./order/CreateOrderTab";
import UpdateOrderTab from "./order/UpdateOrderTab";
import DeleteOrderTab from "./order/DeleteOrderTab";
import EmployeeRevenueTab from "./employee/TotalRevenueOfEmployeeTab";
import AllEmployeesRevenueTab from "./employee/AllEmployeesRevenueTab";
import GetAllPositionsTab from "./position/GetAllPositionsTab";
import CreatePositionTab from "./position/CreatePositionTab";
import GetPositionByIdTab from "./position/GetPositionByIdTab";
import UpdatePositionTab from "./position/UpdatePositionTab";
import DeletePositionByIdTab from "./position/DeletePositionByIdTab";
import GetPositionTotalSalaryTab from "./position/GetPositionTotalSalaryTab";
import CreateWorkCardTab from "./work_card/CreateWorkCardTab";
import UpdateWorkCardTab from "./work_card/UpdateWorkCardTab";
import DeleteWorkCardTab from "./work_card/DeleteWorkCardTab";
import GetWorkCardByIdTab from "./work_card/GetWorkCardByIdTab";
import GetWorkCardByCardNumberTab from "./work_card/GetWorkCardByCardNumberTab";
import CreateOrderItemTab from "./order_item/CreateOrderItemTab";
import GetOrderItemByIdTab from "./order_item/GetOrderItemByIdTab";
import GetOrderItemByQuantityAndProductIdTab from "./order_item/GetOrderItemByQuantityAndProductIdTab";
import CreateEmployeeTab from "./employee/CreateEmployeeTab";
import UpdateEmployeeTab from "./employee/UpdateEmployeeTab";
import DeleteEmployeeByIdTab from "./employee/DeleteEmployeeByIdTab";
import GetEmployeeByIdTab from "./employee/GetEmployeeByIdTab";
import GetAllEmployeesTab from "./employee/GetAllEmployeesTab";
import GetAllEmployeesByPositionIdTab from "./employee/GetAllEmployeesByPositionIdTab";
import IsEmployeeActiveByIdTab from "./employee/IsEmployeeActiveByIdTab";
import CreateProductTab from "./product/CreateProductTab";
import UpdateProductTab from "./product/UpdateProductTab";
import DeleteProductByIdTab from "./product/DeleteProductByIdTab";
import GetAllProductsTab from "./product/GetAllProductsTab";
import GetProductsPopularityTab from "./product/GetProductsPopularityTab";
import GetProductByIdTab from "./product/GetProductByIdTab";


function App() {
    const order_tabs = {label: "Заказ", content: <Tabs tabs={[
            {label: "Получить данные о заказе по ID", content: <OrderGetByIdTab></OrderGetByIdTab>},
            {label: "Получить данные о цене заказа по ID", content: <OrderTotalPriceTab></OrderTotalPriceTab>},
            {label: "Получить данные о всех заказах", content: <GetAllOrdersTab></GetAllOrdersTab>},
            {label: "Создать заказ", content: <CreateOrderTab></CreateOrderTab>},
            {label: "Обновить заказ", content: <UpdateOrderTab></UpdateOrderTab>},
            {label: "Удалить заказ", content: <DeleteOrderTab></DeleteOrderTab>}
        ]}></Tabs>}
    const position_tabs = {label: "Должность", content: <Tabs tabs={[
            {label: "Получить данные по всем должностям", content: <GetAllPositionsTab></GetAllPositionsTab>},
            {label: "Создать должность", content: <CreatePositionTab></CreatePositionTab>},
            {label: "Получить данные о должности по ID", content: <GetPositionByIdTab></GetPositionByIdTab>},
            {label: "Обновить данные о должности", content: <UpdatePositionTab></UpdatePositionTab>},
            {label: "Удалить должность", content: <DeletePositionByIdTab></DeletePositionByIdTab>},
            {label: "Общая зарплата сотрудников должности", content: <GetPositionTotalSalaryTab></GetPositionTotalSalaryTab>}
        ]}></Tabs>}
    const work_card_tabs = {label: "Карточка сотрудника", content: <Tabs tabs={[
            {label: "Создать карту сотрудника", content: <CreateWorkCardTab></CreateWorkCardTab>},
            {label: "Обновить карту сотрудника", content: <UpdateWorkCardTab></UpdateWorkCardTab>},
            {label: "Удалить карту сотрудника", content: <DeleteWorkCardTab></DeleteWorkCardTab>},
            {label: "Получить данные о карте сотрудника по ID", content: <GetWorkCardByIdTab></GetWorkCardByIdTab>},
            {label: "Получить данные о карте сотрудника по номеру", content: <GetWorkCardByCardNumberTab></GetWorkCardByCardNumberTab>}
        ]}></Tabs>}
    const order_item_tabs = {label: "Элемент заказа", content: <Tabs tabs={[
            {label: "Создать элемент заказа", content: <CreateOrderItemTab></CreateOrderItemTab>},
            {label: "Получить данные о элементе заказа по ID", content: <GetOrderItemByIdTab></GetOrderItemByIdTab>},
            {label: "Получить данные о элементе заказа по ID товара и количестве товара", content: <GetOrderItemByQuantityAndProductIdTab>
                </GetOrderItemByQuantityAndProductIdTab>}
        ]}></Tabs>}
    const employee_tabs = {label: "Сотрудник", content: <Tabs tabs={[
            {label: "Создать сотрудника", content: <CreateEmployeeTab></CreateEmployeeTab>},
            {label: "Обновить сотрудника", content: <UpdateEmployeeTab></UpdateEmployeeTab>},
            {label: "Удалить сотрудника", content: <DeleteEmployeeByIdTab></DeleteEmployeeByIdTab>},
            {label: "Получить данные сотрудника по ID", content: <GetEmployeeByIdTab></GetEmployeeByIdTab>},
            {label: "Получить данные всех сотрудников", content: <GetAllEmployeesTab></GetAllEmployeesTab>},
            {label: "Получить данные всех сотрудников по ID должности", content: <GetAllEmployeesByPositionIdTab></GetAllEmployeesByPositionIdTab>},
            {label: "Проверить находится ли сотрудник на работе по ID", content: <IsEmployeeActiveByIdTab></IsEmployeeActiveByIdTab>},
            {label: "Получить данные о выручке сотрудника по ID", content: <EmployeeRevenueTab></EmployeeRevenueTab>},
            {label: "Получить данные о выручке всех сотрудников", content: <AllEmployeesRevenueTab></AllEmployeesRevenueTab>}
        ]}></Tabs>}
    const product_tabs = {label: "Товар", content: <Tabs tabs={[
            {label: "Создать товар", content: <CreateProductTab></CreateProductTab>},
            {label: "Обновить товар", content: <UpdateProductTab></UpdateProductTab>},
            {label: "Удалить товар", content: <DeleteProductByIdTab></DeleteProductByIdTab>},
            {label: "Получить данные по всем товарам", content: <GetAllProductsTab></GetAllProductsTab>},
            {label: "Получить данные о популярности товаров", content: <GetProductsPopularityTab></GetProductsPopularityTab>},
            {label: "Получить данные о товаре по ID", content: <GetProductByIdTab></GetProductByIdTab>},
        ]}></Tabs>}
  return (
    <div className="App">
        <Tabs tabs={[order_tabs, position_tabs, work_card_tabs, order_item_tabs, employee_tabs, product_tabs]}></Tabs>
    </div>
  );
}

export default App;
