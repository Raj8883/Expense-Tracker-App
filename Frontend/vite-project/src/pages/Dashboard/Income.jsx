import React, { useState, useEffect } from 'react'
import DashboardLayout from '../../components/layouts/DashboardLayout'
import IncomeOverview from '../../components/Income/IncomeOverview'
import IncomeList from '../../components/Income/IncomeList'
import axiosInstance from '../../utils/axiosinstance'
import { API_PATHS } from '../../utils/apiPath'
import Modal from '../../components/Modal'
import AddIncomeForm from '../../components/Income/AddIncomeForm'
import DeleteAlert from '../../components/DeleteAlert'
import { useUserAuth } from '../../hooks/useUserAuth'
import toast from 'react-hot-toast'

const Income = () => {
    useUserAuth();

    const [incomeData, setIncomeData] = useState([]);
    const [loading, setLoading] = useState(false)
    const [openDeleteAlert, setOpenDeleteAlert] = useState({
        show: false,
        data: null,
    });
    const [openAddIncomeModal, setOpenAddIncomeModal] = useState(false);
    const [editMode, setEditMode] = useState(false);
    const [editData, setEditData] = useState(null);

    // Get All Income Details 
    const fetchIncomeDetails = async () => {
        if (loading) return;

        setLoading(true);
        try {
            const response = await axiosInstance.get(`${API_PATHS.INCOME.GET_ALL_INCOME}`);

            if (response.data) {
                setIncomeData(response.data);
            }
        } catch (error) {
            console.log("Something went wrong, pleae try again..", error);
        } finally {
            setLoading(false);
        }
    };

    // Handle Add/Edit Income 
    const handleAddIncome = async (income) => {
        const { source, amount, date, icon } = income;

        if (!source.trim()) {
            toast.error("Source is required..")
            return;
        }

        if (!amount || isNaN(amount) || Number(amount) <= 0) {
            toast.error("Amount should be a valid number greater than 0..")
            return;
        }

        if (!date) {
            toast.error("Date is required");
            return;
        }

        try {
            if (editMode && editData) {
                // Update existing income
                await axiosInstance.put(API_PATHS.INCOME.UPDATE_INCOME(editData._id), {
                    source,
                    amount,
                    date,
                    icon,
                });
                toast.success("Income updated successfully..");
            } else {
                // Add new income
                await axiosInstance.post(API_PATHS.INCOME.ADD_INCOME, {
                    source,
                    amount,
                    date,
                    icon,
                });
                toast.success("Income added successfully..");
            }
            setOpenAddIncomeModal(false);
            setEditMode(false);
            setEditData(null);
            fetchIncomeDetails();
        } catch (error) {
            console.error("error adding/updating income!!", error.response?.data?.message || error.message);
        };
    };

    // Handle Edit Income
    const handleEditIncome = (income) => {
        setEditData(income);
        setEditMode(true);
        setOpenAddIncomeModal(true);
    };

    // delete Income 
    const deleteIncome = async (id) => {
        try {
            await axiosInstance.delete(API_PATHS.INCOME.DELETE_INCOME(id));

            setOpenDeleteAlert({ show: false, data: null });
            toast.success("Income details deleted successfully...");
            fetchIncomeDetails();
        } catch (error) {
            console.error("Error deleting income:", error.response?.data?.message || error.message);
        }
    };

    // handle download income details 
    const handleDownloadIncomeDetails = async () => {
        try {
            const response = await axiosInstance.get(API_PATHS.INCOME.DONWLOAD_INCOME, {
                responseType: "blob",
            });

            const url = window.URL.createObjectURL(new Blob([response.data]));
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", "income_details.xlsx");
            document.body.appendChild(link);
            link.click();
            link.parentNode.removeChild(link);
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error("Error downloading income details", error);
            toast.error("Failed to download income details, please try again..");
        }
    };

    useEffect(() => {
        fetchIncomeDetails();
        return () => {

        };
    }, []);

    return (
        <DashboardLayout activeMenu="Income">
            <div className='my-5 mx-auto'>
                <div className='grid grid-cols-1 gap-6'>
                    <div className=''>
                        <IncomeOverview
                            transactions={incomeData}
                            onAddIncome={() => setOpenAddIncomeModal(true)}
                        />
                    </div>

                    <IncomeList
                        transactions={incomeData}
                        onDelete={(id) => {
                            setOpenDeleteAlert({ show: true, data: id });
                        }}
                        onEdit={handleEditIncome}
                        onDownload={handleDownloadIncomeDetails}
                    />
                </div>
                <Modal
                    isopen={openAddIncomeModal}
                    onClose={() => {
                        setOpenAddIncomeModal(false);
                        setEditMode(false);
                        setEditData(null);
                    }}
                    title={editMode ? "Edit Income" : "Add Income"}
                >
                    <AddIncomeForm 
                        onAddIncome={handleAddIncome} 
                        initialData={editData}
                        isEditing={editMode}
                    />
                </Modal>

                <Modal
                    isopen={openDeleteAlert.show}
                    onClose={() => setOpenDeleteAlert({ show: false, data: null })}
                    title="Delete Income">
                    <DeleteAlert
                        content="Are you sure you want to delete this income details?"
                        onDelete={() => deleteIncome(openDeleteAlert.data)}
                        onCancel={() => setOpenDeleteAlert({ show: false, data: null })}
                    />
                    />
                </Modal>
            </div>
        </DashboardLayout>
    )
}

export default Income
