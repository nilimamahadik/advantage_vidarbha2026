import React, { useState } from 'react';
import { Card, Tabs, Form, Input, Select, Button, Row, Col, message, Upload, Checkbox, InputNumber, DatePicker, Radio, Space, Typography, Divider, Alert, Progress, Tag } from 'antd';
import { UploadOutlined, SaveOutlined, CheckCircleOutlined, ClockCircleOutlined, FormOutlined } from '@ant-design/icons';

const { Title, Text } = Typography;
const { Option } = Select;
const { TextArea } = Input;

const ExhibitorForms = () => {
    const [activeTab, setActiveTab] = useState('1');
    const [form] = Form.useForm();

    // Track form completion status
    const [formStatus, setFormStatus] = useState({
        '1': 'completed',
        '2': 'completed',
        '3': 'completed',
        '4': 'completed',
        '5': 'pending',
        '6': 'pending',
        '7': 'pending',
        '8': 'pending',
        '9': 'pending',
        '10': 'pending',
        '11': 'pending',
        '12': 'pending',
        '13': 'pending',
        '14': 'pending',
    });

    const handleSaveForm = async () => {
        try {
            const values = await form.validateFields();
            console.log('Form values:', values);

            // Mark current tab as completed
            setFormStatus(prev => ({
                ...prev,
                [activeTab]: 'completed'
            }));

            message.success('Form saved successfully!');

            // Move to next tab if available
            const nextTab = String(parseInt(activeTab) + 1);
            if (parseInt(nextTab) <= 14) {
                setActiveTab(nextTab);
            }
        } catch (error) {
            message.error('Please fill all required fields!');
        }
    };

    const completedCount = Object.values(formStatus).filter(s => s === 'completed').length;
    const progress = (completedCount / 14) * 100;

    return (
        <div>
            <Title level={3} style={{ marginBottom: 24 }}>
                <FormOutlined style={{ marginRight: 8, color: '#f97316' }} />
                Exhibitor Registration Forms
            </Title>

            <Alert
                message="Complete All Required Forms"
                description={`Please complete all 14 forms to finalize your exhibitor registration. You have completed ${completedCount} out of 14 forms.`}
                type="info"
                showIcon
                style={{ marginBottom: 24 }}
            />

            <Card style={{ marginBottom: 24 }}>
                <div style={{ marginBottom: 16 }}>
                    <Text strong>Overall Progress: {completedCount}/14 Forms Completed</Text>
                </div>
                <Progress percent={Math.round(progress)} strokeColor="#10b981" />
            </Card>

            <Card>
                <Tabs
                    activeKey={activeTab}
                    onChange={setActiveTab}
                    tabPosition="left"
                    items={[
                        {
                            key: '1',
                            label: (
                                <span>
                                    {formStatus['1'] === 'completed' ? <CheckCircleOutlined style={{ color: '#10b981', marginRight: 8 }} /> : <ClockCircleOutlined style={{ color: '#f59e0b', marginRight: 8 }} />}
                                    User Profile
                                </span>
                            ),
                            children: (
                                <Form form={form} layout="vertical" initialValues={{ remember: true }}>
                                    <Title level={4}>User Profile Information</Title>
                                    <Divider />
                                    <Row gutter={16}>
                                        <Col span={12}>
                                            <Form.Item name="companyName" label="Company Name" rules={[{ required: true }]}>
                                                <Input placeholder="Enter company name" />
                                            </Form.Item>
                                        </Col>
                                        <Col span={12}>
                                            <Form.Item name="contactPerson" label="Contact Person" rules={[{ required: true }]}>
                                                <Input placeholder="Full name" />
                                            </Form.Item>
                                        </Col>
                                    </Row>
                                    <Row gutter={16}>
                                        <Col span={12}>
                                            <Form.Item name="designation" label="Designation" rules={[{ required: true }]}>
                                                <Input placeholder="e.g., Marketing Manager" />
                                            </Form.Item>
                                        </Col>
                                        <Col span={12}>
                                            <Form.Item name="email" label="Email" rules={[{ required: true, type: 'email' }]}>
                                                <Input placeholder="email@company.com" />
                                            </Form.Item>
                                        </Col>
                                    </Row>
                                    <Row gutter={16}>
                                        <Col span={12}>
                                            <Form.Item name="phone" label="Phone Number" rules={[{ required: true }]}>
                                                <Input placeholder="+91 XXXXXXXXXX" />
                                            </Form.Item>
                                        </Col>
                                        <Col span={12}>
                                            <Form.Item name="mobile" label="Mobile Number" rules={[{ required: true }]}>
                                                <Input placeholder="+91 XXXXXXXXXX" />
                                            </Form.Item>
                                        </Col>
                                    </Row>
                                    <Form.Item name="address" label="Company Address" rules={[{ required: true }]}>
                                        <TextArea rows={3} placeholder="Complete address" />
                                    </Form.Item>
                                    <Row gutter={16}>
                                        <Col span={8}>
                                            <Form.Item name="city" label="City" rules={[{ required: true }]}>
                                                <Input placeholder="City" />
                                            </Form.Item>
                                        </Col>
                                        <Col span={8}>
                                            <Form.Item name="state" label="State" rules={[{ required: true }]}>
                                                <Input placeholder="State" />
                                            </Form.Item>
                                        </Col>
                                        <Col span={8}>
                                            <Form.Item name="pincode" label="Pincode" rules={[{ required: true }]}>
                                                <Input placeholder="Pincode" />
                                            </Form.Item>
                                        </Col>
                                    </Row>
                                    <Row gutter={16}>
                                        <Col span={12}>
                                            <Form.Item name="gstNumber" label="GST Number">
                                                <Input placeholder="GST Number" />
                                            </Form.Item>
                                        </Col>
                                        <Col span={12}>
                                            <Form.Item name="website" label="Website">
                                                <Input placeholder="www.company.com" />
                                            </Form.Item>
                                        </Col>
                                    </Row>
                                    <Button type="primary" icon={<SaveOutlined />} onClick={handleSaveForm} size="large">
                                        Save & Continue
                                    </Button>
                                </Form>
                            ),
                        },
                        {
                            key: '2',
                            label: (
                                <span>
                                    {formStatus['2'] === 'completed' ? <CheckCircleOutlined style={{ color: '#10b981', marginRight: 8 }} /> : <ClockCircleOutlined style={{ color: '#f59e0b', marginRight: 8 }} />}
                                    Facia Name
                                </span>
                            ),
                            children: (
                                <Form form={form} layout="vertical">
                                    <Title level={4}>Facia Name & Branding</Title>
                                    <Divider />
                                    <Alert message="This is the name that will appear on your booth signage" type="info" showIcon style={{ marginBottom: 16 }} />
                                    <Form.Item name="faciaName" label="Facia Name (Company Name on Booth)" rules={[{ required: true }]}>
                                        <Input placeholder="Enter display name" maxLength={50} showCount />
                                    </Form.Item>
                                    <Form.Item name="faciaNameLocal" label="Facia Name in Local Language (Optional)">
                                        <Input placeholder="Enter name in local language" />
                                    </Form.Item>
                                    <Form.Item name="logoUpload" label="Company Logo Upload" rules={[{ required: true }]}>
                                        <Upload>
                                            <Button icon={<UploadOutlined />}>Upload Logo (PNG/JPG, Max 2MB)</Button>
                                        </Upload>
                                    </Form.Item>
                                    <Form.Item name="brandColors" label="Brand Colors (for booth design)">
                                        <Input placeholder="e.g., #FF5733, Blue, Red" />
                                    </Form.Item>
                                    <Form.Item name="tagline" label="Company Tagline (Optional)">
                                        <Input placeholder="Your company tagline" />
                                    </Form.Item>
                                    <Button type="primary" icon={<SaveOutlined />} onClick={handleSaveForm} size="large">
                                        Save & Continue
                                    </Button>
                                </Form>
                            ),
                        },
                        {
                            key: '3',
                            label: (
                                <span>
                                    {formStatus['3'] === 'completed' ? <CheckCircleOutlined style={{ color: '#10b981', marginRight: 8 }} /> : <ClockCircleOutlined style={{ color: '#f59e0b', marginRight: 8 }} />}
                                    Power & Internet
                                </span>
                            ),
                            children: (
                                <Form form={form} layout="vertical">
                                    <Title level={4}>Power & Internet Requirements</Title>
                                    <Divider />
                                    <Form.Item name="powerRequired" label="Power Connection Required?" rules={[{ required: true }]}>
                                        <Radio.Group>
                                            <Radio value="yes">Yes</Radio>
                                            <Radio value="no">No</Radio>
                                        </Radio.Group>
                                    </Form.Item>
                                    <Form.Item name="powerLoad" label="Estimated Power Load (in KW)" rules={[{ required: true }]}>
                                        <InputNumber min={0} max={50} style={{ width: '100%' }} placeholder="e.g., 5" />
                                    </Form.Item>
                                    <Form.Item name="powerPoints" label="Number of Power Points Required" rules={[{ required: true }]}>
                                        <InputNumber min={0} max={20} style={{ width: '100%' }} placeholder="e.g., 3" />
                                    </Form.Item>
                                    <Form.Item name="internetRequired" label="Internet Connection Required?" rules={[{ required: true }]}>
                                        <Radio.Group>
                                            <Radio value="yes">Yes</Radio>
                                            <Radio value="no">No</Radio>
                                        </Radio.Group>
                                    </Form.Item>
                                    <Form.Item name="internetType" label="Internet Type">
                                        <Select placeholder="Select type">
                                            <Option value="wifi">WiFi</Option>
                                            <Option value="wired">Wired (LAN)</Option>
                                            <Option value="both">Both</Option>
                                        </Select>
                                    </Form.Item>
                                    <Form.Item name="internetSpeed" label="Required Internet Speed">
                                        <Select placeholder="Select speed">
                                            <Option value="10mbps">10 Mbps</Option>
                                            <Option value="50mbps">50 Mbps</Option>
                                            <Option value="100mbps">100 Mbps</Option>
                                            <Option value="custom">Custom (Specify in notes)</Option>
                                        </Select>
                                    </Form.Item>
                                    <Form.Item name="specialPowerRequirements" label="Special Power Requirements">
                                        <TextArea rows={3} placeholder="Any special requirements..." />
                                    </Form.Item>
                                    <Button type="primary" icon={<SaveOutlined />} onClick={handleSaveForm} size="large">
                                        Save & Continue
                                    </Button>
                                </Form>
                            ),
                        },
                        {
                            key: '4',
                            label: (
                                <span>
                                    {formStatus['4'] === 'completed' ? <CheckCircleOutlined style={{ color: '#10b981', marginRight: 8 }} /> : <ClockCircleOutlined style={{ color: '#f59e0b', marginRight: 8 }} />}
                                    Badges
                                </span>
                            ),
                            children: (
                                <Form form={form} layout="vertical">
                                    <Title level={4}>Exhibitor Badges</Title>
                                    <Divider />
                                    <Alert message="Badges are required for all exhibitor staff to access the event" type="info" showIcon style={{ marginBottom: 16 }} />
                                    <Form.Item name="totalBadges" label="Total Number of Badges Required" rules={[{ required: true }]}>
                                        <InputNumber min={1} max={50} style={{ width: '100%' }} placeholder="e.g., 10" />
                                    </Form.Item>
                                    <Form.Item name="setupBadges" label="Setup Day Badges" rules={[{ required: true }]}>
                                        <InputNumber min={0} max={20} style={{ width: '100%' }} placeholder="For setup day" />
                                    </Form.Item>
                                    <Form.Item name="eventBadges" label="Event Day Badges" rules={[{ required: true }]}>
                                        <InputNumber min={0} max={50} style={{ width: '100%' }} placeholder="For event days" />
                                    </Form.Item>
                                    <Divider orientation="left">Badge Details</Divider>
                                    <Form.Item label="Add Staff Members">
                                        <Space direction="vertical" style={{ width: '100%' }}>
                                            <Row gutter={8}>
                                                <Col span={8}>
                                                    <Input placeholder="Staff Name" />
                                                </Col>
                                                <Col span={6}>
                                                    <Input placeholder="Designation" />
                                                </Col>
                                                <Col span={6}>
                                                    <Input placeholder="Mobile" />
                                                </Col>
                                                <Col span={4}>
                                                    <Button>Add</Button>
                                                </Col>
                                            </Row>
                                        </Space>
                                    </Form.Item>
                                    <Form.Item name="parkingPasses" label="Vehicle Parking Passes Required">
                                        <InputNumber min={0} max={10} style={{ width: '100%' }} />
                                    </Form.Item>
                                    <Button type="primary" icon={<SaveOutlined />} onClick={handleSaveForm} size="large">
                                        Save & Continue
                                    </Button>
                                </Form>
                            ),
                        },
                        {
                            key: '5',
                            label: (
                                <span>
                                    {formStatus['5'] === 'completed' ? <CheckCircleOutlined style={{ color: '#10b981', marginRight: 8 }} /> : <ClockCircleOutlined style={{ color: '#f59e0b', marginRight: 8 }} />}
                                    Furniture & AV
                                </span>
                            ),
                            children: (
                                <Form form={form} layout="vertical">
                                    <Title level={4}>Furniture & AV Equipment</Title>
                                    <Divider />
                                    <Title level={5}>Furniture Requirements</Title>
                                    <Row gutter={16}>
                                        <Col span={12}>
                                            <Form.Item name="tables" label="Tables">
                                                <InputNumber min={0} style={{ width: '100%' }} />
                                            </Form.Item>
                                        </Col>
                                        <Col span={12}>
                                            <Form.Item name="chairs" label="Chairs">
                                                <InputNumber min={0} style={{ width: '100%' }} />
                                            </Form.Item>
                                        </Col>
                                    </Row>
                                    <Row gutter={16}>
                                        <Col span={12}>
                                            <Form.Item name="counters" label="Reception Counters">
                                                <InputNumber min={0} style={{ width: '100%' }} />
                                            </Form.Item>
                                        </Col>
                                        <Col span={12}>
                                            <Form.Item name="displayStands" label="Display Stands">
                                                <InputNumber min={0} style={{ width: '100%' }} />
                                            </Form.Item>
                                        </Col>
                                    </Row>
                                    <Form.Item name="sofaSet" label="Sofa Set Required">
                                        <Radio.Group>
                                            <Radio value="yes">Yes</Radio>
                                            <Radio value="no">No</Radio>
                                        </Radio.Group>
                                    </Form.Item>
                                    <Divider />
                                    <Title level={5}>AV Equipment</Title>
                                    <Form.Item name="tvLed" label="TV/LED Screen">
                                        <Select placeholder="Select size">
                                            <Option value="32inch">32 inch</Option>
                                            <Option value="42inch">42 inch</Option>
                                            <Option value="55inch">55 inch</Option>
                                            <Option value="none">Not Required</Option>
                                        </Select>
                                    </Form.Item>
                                    <Form.Item name="projector" label="Projector Required">
                                        <Radio.Group>
                                            <Radio value="yes">Yes</Radio>
                                            <Radio value="no">No</Radio>
                                        </Radio.Group>
                                    </Form.Item>
                                    <Form.Item name="soundSystem" label="Sound System">
                                        <Checkbox.Group>
                                            <Checkbox value="speakers">Speakers</Checkbox>
                                            <Checkbox value="microphone">Microphone</Checkbox>
                                            <Checkbox value="mixer">Mixer</Checkbox>
                                        </Checkbox.Group>
                                    </Form.Item>
                                    <Form.Item name="additionalFurniture" label="Additional Requirements">
                                        <TextArea rows={3} placeholder="Specify any additional furniture or AV needs..." />
                                    </Form.Item>
                                    <Button type="primary" icon={<SaveOutlined />} onClick={handleSaveForm} size="large">
                                        Save & Continue
                                    </Button>
                                </Form>
                            ),
                        },
                        {
                            key: '6',
                            label: (
                                <span>
                                    {formStatus['6'] === 'completed' ? <CheckCircleOutlined style={{ color: '#10b981', marginRight: 8 }} /> : <ClockCircleOutlined style={{ color: '#f59e0b', marginRight: 8 }} />}
                                    Host/Hostess
                                </span>
                            ),
                            children: (
                                <Form form={form} layout="vertical">
                                    <Title level={4}>Host/Hostess Requirements</Title>
                                    <Divider />
                                    <Form.Item name="hostessRequired" label="Host/Hostess Required?" rules={[{ required: true }]}>
                                        <Radio.Group>
                                            <Radio value="yes">Yes</Radio>
                                            <Radio value="no">No</Radio>
                                        </Radio.Group>
                                    </Form.Item>
                                    <Form.Item name="numberOfHostess" label="Number of Host/Hostess">
                                        <InputNumber min={0} max={10} style={{ width: '100%' }} />
                                    </Form.Item>
                                    <Form.Item name="hostessDuration" label="Duration">
                                        <Select placeholder="Select duration">
                                            <Option value="fullday">Full Day (All Event Days)</Option>
                                            <Option value="halfday">Half Day</Option>
                                            <Option value="specific">Specific Days Only</Option>
                                        </Select>
                                    </Form.Item>
                                    <Form.Item name="hostessLanguage" label="Language Proficiency Required">
                                        <Checkbox.Group>
                                            <Checkbox value="english">English</Checkbox>
                                            <Checkbox value="hindi">Hindi</Checkbox>
                                            <Checkbox value="marathi">Marathi</Checkbox>
                                            <Checkbox value="other">Other</Checkbox>
                                        </Checkbox.Group>
                                    </Form.Item>
                                    <Form.Item name="hostessResponsibilities" label="Key Responsibilities">
                                        <Checkbox.Group>
                                            <Checkbox value="greeting">Greeting Visitors</Checkbox>
                                            <Checkbox value="product">Product Demonstration</Checkbox>
                                            <Checkbox value="leadgen">Lead Generation</Checkbox>
                                            <Checkbox value="distribution">Collateral Distribution</Checkbox>
                                        </Checkbox.Group>
                                    </Form.Item>
                                    <Form.Item name="hostessNotes" label="Additional Requirements">
                                        <TextArea rows={3} placeholder="Any specific requirements..." />
                                    </Form.Item>
                                    <Button type="primary" icon={<SaveOutlined />} onClick={handleSaveForm} size="large">
                                        Save & Continue
                                    </Button>
                                </Form>
                            ),
                        },
                        {
                            key: '7',
                            label: (
                                <span>
                                    {formStatus['7'] === 'completed' ? <CheckCircleOutlined style={{ color: '#10b981', marginRight: 8 }} /> : <ClockCircleOutlined style={{ color: '#f59e0b', marginRight: 8 }} />}
                                    Catalogue Entry
                                </span>
                            ),
                            children: (
                                <Form form={form} layout="vertical">
                                    <Title level={4}>Catalogue Entry</Title>
                                    <Divider />
                                    <Alert message="This information will appear in the official event catalogue" type="info" showIcon style={{ marginBottom: 16 }} />
                                    <Form.Item name="catalogueCompanyName" label="Company Name" rules={[{ required: true }]}>
                                        <Input placeholder="As it should appear in catalogue" />
                                    </Form.Item>
                                    <Form.Item name="catalogueDescription" label="Company Description" rules={[{ required: true }]}>
                                        <TextArea rows={5} maxLength={500} showCount placeholder="Brief description of your company and products/services (max 500 characters)" />
                                    </Form.Item>
                                    <Form.Item name="catalogueProducts" label="Key Products/Services" rules={[{ required: true }]}>
                                        <TextArea rows={3} placeholder="List your main products or services" />
                                    </Form.Item>
                                    <Form.Item name="catalogueLogo" label="High-Resolution Logo" rules={[{ required: true }]}>
                                        <Upload>
                                            <Button icon={<UploadOutlined />}>Upload Logo (Min 300 DPI, PNG/JPG)</Button>
                                        </Upload>
                                    </Form.Item>
                                    <Form.Item name="catalogueProductImage" label="Product Images">
                                        <Upload multiple>
                                            <Button icon={<UploadOutlined />}>Upload Product Images (Max 3 images)</Button>
                                        </Upload>
                                    </Form.Item>
                                    <Row gutter={16}>
                                        <Col span={12}>
                                            <Form.Item name="catalogueWebsite" label="Website">
                                                <Input placeholder="www.company.com" />
                                            </Form.Item>
                                        </Col>
                                        <Col span={12}>
                                            <Form.Item name="catalogueEmail" label="Contact Email">
                                                <Input placeholder="contact@company.com" />
                                            </Form.Item>
                                        </Col>
                                    </Row>
                                    <Button type="primary" icon={<SaveOutlined />} onClick={handleSaveForm} size="large">
                                        Save & Continue
                                    </Button>
                                </Form>
                            ),
                        },
                        {
                            key: '8',
                            label: (
                                <span>
                                    {formStatus['8'] === 'completed' ? <CheckCircleOutlined style={{ color: '#10b981', marginRight: 8 }} /> : <ClockCircleOutlined style={{ color: '#f59e0b', marginRight: 8 }} />}
                                    Heavy Equipment
                                </span>
                            ),
                            children: (
                                <Form form={form} layout="vertical">
                                    <Title level={4}>Heavy Equipment & Machinery</Title>
                                    <Divider />
                                    <Form.Item name="heavyEquipment" label="Will you display heavy equipment or machinery?" rules={[{ required: true }]}>
                                        <Radio.Group>
                                            <Radio value="yes">Yes</Radio>
                                            <Radio value="no">No</Radio>
                                        </Radio.Group>
                                    </Form.Item>
                                    <Form.Item name="equipmentDetails" label="Equipment Details">
                                        <TextArea rows={4} placeholder="Describe the equipment/machinery (model, size, weight, etc.)" />
                                    </Form.Item>
                                    <Row gutter={16}>
                                        <Col span={12}>
                                            <Form.Item name="equipmentWeight" label="Approximate Weight (in KG)">
                                                <InputNumber min={0} style={{ width: '100%' }} />
                                            </Form.Item>
                                        </Col>
                                        <Col span={12}>
                                            <Form.Item name="equipmentDimensions" label="Dimensions (L x W x H in meters)">
                                                <Input placeholder="e.g., 5 x 3 x 2" />
                                            </Form.Item>
                                        </Col>
                                    </Row>
                                    <Form.Item name="cranageRequired" label="Cranage Required for Installation?">
                                        <Radio.Group>
                                            <Radio value="yes">Yes</Radio>
                                            <Radio value="no">No</Radio>
                                        </Radio.Group>
                                    </Form.Item>
                                    <Form.Item name="cranageCapacity" label="Crane Capacity Required (in tons)">
                                        <InputNumber min={0} style={{ width: '100%' }} />
                                    </Form.Item>
                                    <Form.Item name="floorLoad" label="Floor Load Capacity Required (kg/sq.m)">
                                        <InputNumber min={0} style={{ width: '100%' }} />
                                    </Form.Item>
                                    <Form.Item name="installationDate" label="Preferred Installation Date">
                                        <DatePicker style={{ width: '100%' }} />
                                    </Form.Item>
                                    <Form.Item name="equipmentNotes" label="Special Installation Requirements">
                                        <TextArea rows={3} placeholder="Any special requirements for installation..." />
                                    </Form.Item>
                                    <Button type="primary" icon={<SaveOutlined />} onClick={handleSaveForm} size="large">
                                        Save & Continue
                                    </Button>
                                </Form>
                            ),
                        },
                        {
                            key: '9',
                            label: (
                                <span>
                                    {formStatus['9'] === 'completed' ? <CheckCircleOutlined style={{ color: '#10b981', marginRight: 8 }} /> : <ClockCircleOutlined style={{ color: '#f59e0b', marginRight: 8 }} />}
                                    Stall Design
                                </span>
                            ),
                            children: (
                                <Form form={form} layout="vertical">
                                    <Title level={4}>Stall Design Preference</Title>
                                    <Divider />
                                    <Form.Item name="stallDesign" label="Stall Design Option" rules={[{ required: true }]}>
                                        <Radio.Group>
                                            <Space direction="vertical">
                                                <Radio value="standard">Standard Shell Scheme (Provided by Organizer)</Radio>
                                                <Radio value="custom">Custom Design (Own Contractor)</Radio>
                                                <Radio value="organizer">Custom Design by Organizer</Radio>
                                            </Space>
                                        </Radio.Group>
                                    </Form.Item>
                                    <Form.Item name="designPreference" label="Design Preference">
                                        <Select placeholder="Select style">
                                            <Option value="modern">Modern & Minimalist</Option>
                                            <Option value="traditional">Traditional</Option>
                                            <Option value="tech">High-Tech/Digital</Option>
                                            <Option value="creative">Creative/Artistic</Option>
                                        </Select>
                                    </Form.Item>
                                    <Form.Item name="designTheme" label="Theme/Concept">
                                        <TextArea rows={3} placeholder="Describe your preferred theme or concept..." />
                                    </Form.Item>
                                    <Form.Item name="stallHeight" label="Stall Height Requirement">
                                        <Select placeholder="Select height">
                                            <Option value="standard">Standard (3 meters)</Option>
                                            <Option value="elevated">Elevated (4-5 meters)</Option>
                                            <Option value="double">Double Decker</Option>
                                        </Select>
                                    </Form.Item>
                                    <Form.Item name="specialFeatures" label="Special Features Required">
                                        <Checkbox.Group>
                                            <Space direction="vertical">
                                                <Checkbox value="storage">Storage Room</Checkbox>
                                                <Checkbox value="meeting">Meeting Room</Checkbox>
                                                <Checkbox value="pantry">Pantry</Checkbox>
                                                <Checkbox value="demo">Demo Area</Checkbox>
                                                <Checkbox value="lounge">VIP Lounge</Checkbox>
                                            </Space>
                                        </Checkbox.Group>
                                    </Form.Item>
                                    <Form.Item name="designDrawing" label="Upload Design Drawing/Reference">
                                        <Upload>
                                            <Button icon={<UploadOutlined />}>Upload Design Files (PDF/JPG)</Button>
                                        </Upload>
                                    </Form.Item>
                                    <Button type="primary" icon={<SaveOutlined />} onClick={handleSaveForm} size="large">
                                        Save & Continue
                                    </Button>
                                </Form>
                            ),
                        },
                        {
                            key: '10',
                            label: (
                                <span>
                                    {formStatus['10'] === 'completed' ? <CheckCircleOutlined style={{ color: '#10b981', marginRight: 8 }} /> : <ClockCircleOutlined style={{ color: '#f59e0b', marginRight: 8 }} />}
                                    Contractor Details
                                </span>
                            ),
                            children: (
                                <Form form={form} layout="vertical">
                                    <Title level={4}>Contractor Details</Title>
                                    <Divider />
                                    <Alert message="If using own contractor, please provide their details" type="info" showIcon style={{ marginBottom: 16 }} />
                                    <Form.Item name="usingOwnContractor" label="Using Own Contractor?" rules={[{ required: true }]}>
                                        <Radio.Group>
                                            <Radio value="yes">Yes</Radio>
                                            <Radio value="no">No (Will use organizer's contractor)</Radio>
                                        </Radio.Group>
                                    </Form.Item>
                                    <Form.Item name="contractorName" label="Contractor/Agency Name">
                                        <Input placeholder="Contractor company name" />
                                    </Form.Item>
                                    <Row gutter={16}>
                                        <Col span={12}>
                                            <Form.Item name="contractorContact" label="Contact Person">
                                                <Input placeholder="Full name" />
                                            </Form.Item>
                                        </Col>
                                        <Col span={12}>
                                            <Form.Item name="contractorPhone" label="Phone Number">
                                                <Input placeholder="+91 XXXXXXXXXX" />
                                            </Form.Item>
                                        </Col>
                                    </Row>
                                    <Form.Item name="contractorEmail" label="Email">
                                        <Input placeholder="contractor@company.com" />
                                    </Form.Item>
                                    <Form.Item name="contractorAddress" label="Contractor Address">
                                        <TextArea rows={2} placeholder="Complete address" />
                                    </Form.Item>
                                    <Form.Item name="contractorGST" label="GST Number">
                                        <Input placeholder="GST Number" />
                                    </Form.Item>
                                    <Form.Item name="contractorInsurance" label="Insurance Certificate">
                                        <Upload>
                                            <Button icon={<UploadOutlined />}>Upload Insurance Certificate</Button>
                                        </Upload>
                                    </Form.Item>
                                    <Form.Item name="setupSchedule" label="Setup Schedule">
                                        <TextArea rows={3} placeholder="Proposed setup timeline..." />
                                    </Form.Item>
                                    <Button type="primary" icon={<SaveOutlined />} onClick={handleSaveForm} size="large">
                                        Save & Continue
                                    </Button>
                                </Form>
                            ),
                        },
                        {
                            key: '11',
                            label: (
                                <span>
                                    {formStatus['11'] === 'completed' ? <CheckCircleOutlined style={{ color: '#10b981', marginRight: 8 }} /> : <ClockCircleOutlined style={{ color: '#f59e0b', marginRight: 8 }} />}
                                    Undertaking
                                </span>
                            ),
                            children: (
                                <Form form={form} layout="vertical">
                                    <Title level={4}>Undertaking & Compliance</Title>
                                    <Divider />
                                    <Alert message="Please read and accept all terms and conditions" type="warning" showIcon style={{ marginBottom: 16 }} />
                                    <Card style={{ marginBottom: 16, maxHeight: 300, overflow: 'auto' }}>
                                        <Text strong>Terms & Conditions:</Text>
                                        <ol style={{ marginTop: 16 }}>
                                            <li>All exhibitors must follow event rules and regulations</li>
                                            <li>Setup must be completed before the event opening time</li>
                                            <li>No modifications to electrical or structural elements without approval</li>
                                            <li>Fire safety regulations must be strictly followed</li>
                                            <li>Insurance coverage is mandatory for all exhibits</li>
                                            <li>Exhibitors are responsible for their staff conduct</li>
                                            <li>Noise levels must be kept within permissible limits</li>
                                            <li>All installations must be approved by the technical committee</li>
                                            <li>Exhibitors must ensure booth cleanliness</li>
                                            <li>No subletting of booth space is permitted</li>
                                        </ol>
                                    </Card>
                                    <Form.Item name="agreeTerms" valuePropName="checked" rules={[{ required: true, message: 'You must accept terms and conditions' }]}>
                                        <Checkbox>I have read and agree to all terms and conditions</Checkbox>
                                    </Form.Item>
                                    <Form.Item name="fireSafety" valuePropName="checked" rules={[{ required: true }]}>
                                        <Checkbox>I confirm compliance with fire safety regulations</Checkbox>
                                    </Form.Item>
                                    <Form.Item name="insurance" valuePropName="checked" rules={[{ required: true }]}>
                                        <Checkbox>I confirm that adequate insurance coverage is in place</Checkbox>
                                    </Form.Item>
                                    <Form.Item name="indemnity" valuePropName="checked" rules={[{ required: true }]}>
                                        <Checkbox>I agree to indemnify the organizers against any claims</Checkbox>
                                    </Form.Item>
                                    <Divider />
                                    <Row gutter={16}>
                                        <Col span={12}>
                                            <Form.Item name="authorizedName" label="Authorized Signatory Name" rules={[{ required: true }]}>
                                                <Input placeholder="Full name" />
                                            </Form.Item>
                                        </Col>
                                        <Col span={12}>
                                            <Form.Item name="authorizedDesignation" label="Designation" rules={[{ required: true }]}>
                                                <Input placeholder="e.g., Managing Director" />
                                            </Form.Item>
                                        </Col>
                                    </Row>
                                    <Form.Item name="signature" label="Digital Signature">
                                        <Upload>
                                            <Button icon={<UploadOutlined />}>Upload Signature (PNG/JPG)</Button>
                                        </Upload>
                                    </Form.Item>
                                    <Form.Item name="companyStamp" label="Company Stamp/Seal">
                                        <Upload>
                                            <Button icon={<UploadOutlined />}>Upload Company Stamp</Button>
                                        </Upload>
                                    </Form.Item>
                                    <Button type="primary" icon={<SaveOutlined />} onClick={handleSaveForm} size="large">
                                        Save & Continue
                                    </Button>
                                </Form>
                            ),
                        },
                        {
                            key: '12',
                            label: (
                                <span>
                                    {formStatus['12'] === 'completed' ? <CheckCircleOutlined style={{ color: '#10b981', marginRight: 8 }} /> : <ClockCircleOutlined style={{ color: '#f59e0b', marginRight: 8 }} />}
                                    Participation Form
                                </span>
                            ),
                            children: (
                                <Form form={form} layout="vertical">
                                    <Title level={4}>Participation Details</Title>
                                    <Divider />
                                    <Form.Item name="participationType" label="Type of Participation" rules={[{ required: true }]}>
                                        <Select placeholder="Select type">
                                            <Option value="exhibitor">Exhibitor</Option>
                                            <Option value="sponsor">Sponsor</Option>
                                            <Option value="both">Exhibitor + Sponsor</Option>
                                        </Select>
                                    </Form.Item>
                                    <Form.Item name="industry" label="Industry/Sector" rules={[{ required: true }]}>
                                        <Select placeholder="Select industry">
                                            <Option value="it">Information Technology</Option>
                                            <Option value="manufacturing">Manufacturing</Option>
                                            <Option value="healthcare">Healthcare</Option>
                                            <Option value="education">Education</Option>
                                            <Option value="automotive">Automotive</Option>
                                            <Option value="other">Other</Option>
                                        </Select>
                                    </Form.Item>
                                    <Form.Item name="products" label="Products/Services to Display" rules={[{ required: true }]}>
                                        <TextArea rows={4} placeholder="List main products or services..." />
                                    </Form.Item>
                                    <Form.Item name="targetAudience" label="Target Audience">
                                        <Checkbox.Group>
                                            <Space direction="vertical">
                                                <Checkbox value="b2b">B2B (Business to Business)</Checkbox>
                                                <Checkbox value="b2c">B2C (Business to Consumer)</Checkbox>
                                                <Checkbox value="government">Government</Checkbox>
                                                <Checkbox value="academia">Academia</Checkbox>
                                            </Space>
                                        </Checkbox.Group>
                                    </Form.Item>
                                    <Form.Item name="previousParticipation" label="Previously Participated in This Event?">
                                        <Radio.Group>
                                            <Radio value="yes">Yes</Radio>
                                            <Radio value="no">No</Radio>
                                        </Radio.Group>
                                    </Form.Item>
                                    <Form.Item name="expectations" label="Expectations from This Event">
                                        <TextArea rows={4} placeholder="What are your goals and expectations..." />
                                    </Form.Item>
                                    <Form.Item name="marketingActivities" label="Planned Marketing Activities">
                                        <Checkbox.Group>
                                            <Space direction="vertical">
                                                <Checkbox value="demo">Product Demonstrations</Checkbox>
                                                <Checkbox value="giveaway">Giveaways/Promotional Items</Checkbox>
                                                <Checkbox value="contest">Contests/Games</Checkbox>
                                                <Checkbox value="presentation">Presentations/Talks</Checkbox>
                                            </Space>
                                        </Checkbox.Group>
                                    </Form.Item>
                                    <Button type="primary" icon={<SaveOutlined />} onClick={handleSaveForm} size="large">
                                        Save & Continue
                                    </Button>
                                </Form>
                            ),
                        },
                        {
                            key: '13',
                            label: (
                                <span>
                                    {formStatus['13'] === 'completed' ? <CheckCircleOutlined style={{ color: '#10b981', marginRight: 8 }} /> : <ClockCircleOutlined style={{ color: '#f59e0b', marginRight: 8 }} />}
                                    Advertisement
                                </span>
                            ),
                            children: (
                                <Form form={form} layout="vertical">
                                    <Title level={4}>Advertisement & Sponsorship Options</Title>
                                    <Divider />
                                    <Alert message="Enhance your brand visibility with additional advertising options" type="info" showIcon style={{ marginBottom: 16 }} />
                                    <Form.Item name="catalogueAd" label="Catalogue Advertisement">
                                        <Select placeholder="Select ad size">
                                            <Option value="none">No Advertisement</Option>
                                            <Option value="full">Full Page</Option>
                                            <Option value="half">Half Page</Option>
                                            <Option value="quarter">Quarter Page</Option>
                                        </Select>
                                    </Form.Item>
                                    <Form.Item name="bannerAd" label="Venue Banners">
                                        <Checkbox.Group>
                                            <Space direction="vertical">
                                                <Checkbox value="entrance">Entrance Banner</Checkbox>
                                                <Checkbox value="hall">Hall Banners</Checkbox>
                                                <Checkbox value="parking">Parking Area Banner</Checkbox>
                                            </Space>
                                        </Checkbox.Group>
                                    </Form.Item>
                                    <Form.Item name="digitalAd" label="Digital Advertising">
                                        <Checkbox.Group>
                                            <Space direction="vertical">
                                                <Checkbox value="website">Website Advertisement</Checkbox>
                                                <Checkbox value="app">Mobile App Banner</Checkbox>
                                                <Checkbox value="screen">LED Screen Ads</Checkbox>
                                                <Checkbox value="social">Social Media Promotion</Checkbox>
                                            </Space>
                                        </Checkbox.Group>
                                    </Form.Item>
                                    <Form.Item name="badgeAd" label="Badge Advertisement">
                                        <Radio.Group>
                                            <Radio value="yes">Yes - Logo on all visitor badges</Radio>
                                            <Radio value="no">No</Radio>
                                        </Radio.Group>
                                    </Form.Item>
                                    <Form.Item name="directoryListing" label="Enhanced Directory Listing">
                                        <Radio.Group>
                                            <Radio value="premium">Premium Listing</Radio>
                                            <Radio value="featured">Featured Listing</Radio>
                                            <Radio value="standard">Standard Listing</Radio>
                                        </Radio.Group>
                                    </Form.Item>
                                    <Form.Item name="promotionalMaterial" label="Promotional Material Distribution">
                                        <Checkbox.Group>
                                            <Space direction="vertical">
                                                <Checkbox value="bag">Brochure in Delegate Bags</Checkbox>
                                                <Checkbox value="lounge">Collaterals in VIP Lounge</Checkbox>
                                                <Checkbox value="registration">Registration Counter Display</Checkbox>
                                            </Space>
                                        </Checkbox.Group>
                                    </Form.Item>
                                    <Form.Item name="adCreative" label="Upload Advertisement Creative">
                                        <Upload multiple>
                                            <Button icon={<UploadOutlined />}>Upload Ad Files (PDF/JPG)</Button>
                                        </Upload>
                                    </Form.Item>
                                    <Button type="primary" icon={<SaveOutlined />} onClick={handleSaveForm} size="large">
                                        Save & Continue
                                    </Button>
                                </Form>
                            ),
                        },
                        {
                            key: '14',
                            label: (
                                <span>
                                    {formStatus['14'] === 'completed' ? <CheckCircleOutlined style={{ color: '#10b981', marginRight: 8 }} /> : <ClockCircleOutlined style={{ color: '#f59e0b', marginRight: 8 }} />}
                                    Sponsorship
                                </span>
                            ),
                            children: (
                                <Form form={form} layout="vertical">
                                    <Title level={4}>Sponsorship Opportunities</Title>
                                    <Divider />
                                    <Alert message="Explore premium sponsorship packages for maximum brand exposure" type="info" showIcon style={{ marginBottom: 16 }} />
                                    <Form.Item name="sponsorshipInterest" label="Interested in Sponsorship?" rules={[{ required: true }]}>
                                        <Radio.Group>
                                            <Space direction="vertical">
                                                <Radio value="yes">Yes, I'm interested</Radio>
                                                <Radio value="no">No, exhibitor only</Radio>
                                                <Radio value="info">Need more information</Radio>
                                            </Space>
                                        </Radio.Group>
                                    </Form.Item>
                                    <Form.Item name="sponsorshipTier" label="Sponsorship Tier">
                                        <Select placeholder="Select tier">
                                            <Option value="platinum">Platinum Sponsor</Option>
                                            <Option value="gold">Gold Sponsor</Option>
                                            <Option value="silver">Silver Sponsor</Option>
                                            <Option value="bronze">Bronze Sponsor</Option>
                                            <Option value="category">Category Sponsor</Option>
                                        </Select>
                                    </Form.Item>
                                    <Form.Item name="sponsorshipCategory" label="Sponsorship Category">
                                        <Checkbox.Group>
                                            <Space direction="vertical">
                                                <Checkbox value="title">Title Sponsor</Checkbox>
                                                <Checkbox value="keynote">Keynote Session Sponsor</Checkbox>
                                                <Checkbox value="lunch">Lunch/Dinner Sponsor</Checkbox>
                                                <Checkbox value="networking">Networking Event Sponsor</Checkbox>
                                                <Checkbox value="lounge">VIP Lounge Sponsor</Checkbox>
                                                <Checkbox value="wifi">WiFi Sponsor</Checkbox>
                                                <Checkbox value="charging">Charging Station Sponsor</Checkbox>
                                            </Space>
                                        </Checkbox.Group>
                                    </Form.Item>
                                    <Form.Item name="sponsorshipBenefits" label="Expected Benefits">
                                        <TextArea rows={4} placeholder="What benefits are you looking for from sponsorship..." />
                                    </Form.Item>
                                    <Form.Item name="sponsorshipBudget" label="Approximate Budget Range">
                                        <Select placeholder="Select budget range">
                                            <Option value="50k-1l">₹50,000 - ₹1,00,000</Option>
                                            <Option value="1l-3l">₹1,00,000 - ₹3,00,000</Option>
                                            <Option value="3l-5l">₹3,00,000 - ₹5,00,000</Option>
                                            <Option value="5l+">₹5,00,000+</Option>
                                            <Option value="custom">Custom Package</Option>
                                        </Select>
                                    </Form.Item>
                                    <Form.Item name="customSponsorshipRequest" label="Custom Sponsorship Requests">
                                        <TextArea rows={4} placeholder="Any specific sponsorship requirements or custom package requests..." />
                                    </Form.Item>
                                    <Form.Item name="previousSponsorship" label="Previously Sponsored Similar Events?">
                                        <Radio.Group>
                                            <Radio value="yes">Yes</Radio>
                                            <Radio value="no">No</Radio>
                                        </Radio.Group>
                                    </Form.Item>
                                    <Button type="primary" icon={<SaveOutlined />} onClick={handleSaveForm} size="large">
                                        Submit All Forms
                                    </Button>
                                </Form>
                            ),
                        },
                    ]}
                />
            </Card>
        </div>
    );
};

export default ExhibitorForms;
