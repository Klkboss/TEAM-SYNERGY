import axios from 'axios';

const API_URL = 'http://localhost:5000/api/members';

const getAllMembers = async () => {
    const response = await axios.get(API_URL);
    return response.data;
};

const getMemberById = async (id) => {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
};

const createMember = async (memberData) => {
    const response = await axios.post(API_URL, memberData, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    });
    return response.data;
};

const deleteMember = async (id) => {
    const response = await axios.delete(`${API_URL}/${id}`);
    return response.data;
};

export default {
    getAllMembers,
    getMemberById,
    createMember,
    deleteMember
};
