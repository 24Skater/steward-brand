/** One realistic use of every component, shared by the checks that cover all of them. */
import * as React from "react";
import {
  Accordion,
  AccordionItem,
  Alert,
  AlertDescription,
  AlertTitle,
  AppBar,
  AppSwitcher,
  AuthDivider,
  AuthForm,
  AuthLayout,
  AuthPanel,
  Autocomplete,
  Avatar,
  AvatarFallback,
  AvatarImage,
  Backdrop,
  Badge,
  BarChart,
  Box,
  Breadcrumb,
  Button,
  ButtonGroup,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Carousel,
  ChatComposer,
  ChatMessage,
  ChatThread,
  ChatTyping,
  Checkbox,
  Chip,
  Combobox,
  ConfirmDialog,
  Container,
  CurrencyInput,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  Divider,
  DonutChart,
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  FormField,
  FormFieldRow,
  Grid,
  Input,
  InputIcon,
  Label,
  LineChart,
  List,
  ListItem,
  Marquee,
  NavigationMenu,
  NumberTicker,
  Pagination,
  Pattern,
  Progress,
  Radio,
  RadioGroup,
  SearchBar,
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarLink,
  SidebarSection,
  SidebarSectionTitle,
  SidebarSeparator,
  Skeleton,
  Slider,
  Snackbar,
  Sparkline,
  SpeedDial,
  Spinner,
  SpotlightCard,
  Stack,
  StatCard,
  Stepper,
  Switch,
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  TextLink,
  Toast,
  ToastAction,
  ToastClose,
  ToastDescription,
  ToastProvider,
  ToastTitle,
  ToastViewport,
  ToggleGroup,
  Tooltip,
  Typography,
} from "..";

const ignore = () => {};

export const months = [
  { label: "Jan", gifts: 120, pledges: 80 },
  { label: "Feb", gifts: 90, pledges: 60 },
  { label: "Mar", gifts: 150, pledges: 100 },
];

export const series = [
  { key: "gifts", label: "Gifts" },
  { key: "pledges", label: "Pledges" },
];

export const samples: Record<string, React.ReactElement> = {
  Accordion: (
    <Accordion>
      <AccordionItem title="When are services?" defaultOpen>
        Sundays at 9 and 11.
      </AccordionItem>
      <AccordionItem title="Where do I park?">Behind the chapel.</AccordionItem>
    </Accordion>
  ),
  Alert: (
    <Alert variant="warning">
      <AlertTitle>Backup is late</AlertTitle>
      <AlertDescription>The last one ran on Monday.</AlertDescription>
    </Alert>
  ),
  AppBar: (
    <AppBar brand="Congregation" actions={<Button size="sm">Add</Button>}>
      <SearchBar aria-label="Search people" value="" onValueChange={ignore} />
    </AppBar>
  ),
  AppSwitcher: (
    <AppSwitcher
      apps={[
        { key: "table", name: "Table", href: "/table" },
        { key: "chms", name: "Congregation", href: "/chms" },
      ]}
      currentAppKey="table"
    />
  ),
  AuthLayout: (
    <AuthLayout panel={<AuthPanel visual={<Pattern name="arches" />} heading="Welcome" dots={3} />}>
      <AuthForm heading="Sign in" description="Use your church email." footer="Need help?">
        <FormFieldRow
          label="Password"
          htmlFor="sample-password"
          aside={<TextLink href="/forgot">Forgot it?</TextLink>}
        >
          <InputIcon id="sample-password" type="password" icon={<svg />} />
        </FormFieldRow>
        <AuthDivider />
        <Button>Sign in</Button>
      </AuthForm>
    </AuthLayout>
  ),
  Autocomplete: (
    <Autocomplete
      aria-label="City"
      options={[{ value: "Austin" }]}
      value=""
      onValueChange={ignore}
    />
  ),
  Avatar: (
    <Avatar>
      <AvatarImage src="/ana.jpg" alt="Ana Diaz" />
      <AvatarFallback>AD</AvatarFallback>
    </Avatar>
  ),
  Backdrop: (
    <Backdrop open contained>
      Saving
    </Backdrop>
  ),
  Badge: <Badge variant="success">Active</Badge>,
  BarChart: <BarChart aria-label="Giving by month" data={months} series={series} />,
  Breadcrumb: <Breadcrumb items={[{ label: "People", href: "/people" }, { label: "Ana Diaz" }]} />,
  Button: <Button>Save</Button>,
  ButtonGroup: (
    <ButtonGroup aria-label="View">
      <Button variant="outline">Day</Button>
      <Button variant="outline">Week</Button>
    </ButtonGroup>
  ),
  Card: (
    <Card>
      <CardHeader>
        <CardTitle>Building fund</CardTitle>
        <CardDescription>Raised so far</CardDescription>
      </CardHeader>
      <CardContent>$40,000</CardContent>
      <CardFooter>Ends in May</CardFooter>
    </Card>
  ),
  Carousel: (
    <Carousel aria-label="Announcements">
      <p>Potluck on Sunday</p>
      <p>Youth camp sign-up</p>
    </Carousel>
  ),
  Chat: (
    <div>
      <ChatThread aria-label="Chat with Ana">
        <ChatMessage author="Ana" time="9:41">
          Can you serve on Sunday?
        </ChatMessage>
        <ChatMessage side="sent" status="Read">
          Yes!
        </ChatMessage>
        <ChatTyping author="Ana" />
      </ChatThread>
      <ChatComposer onSend={ignore} />
    </div>
  ),
  Checkbox: (
    <div>
      <Checkbox id="sample-terms" />
      <Label htmlFor="sample-terms">I agree</Label>
    </div>
  ),
  Chip: (
    <Chip onClick={ignore} onRemove={ignore} selected>
      Kids
    </Chip>
  ),
  Combobox: (
    <div>
      <Label htmlFor="sample-group">Group</Label>
      <Combobox id="sample-group" options={[{ value: "kids", label: "Kids" }]} />
    </div>
  ),
  ConfirmDialog: (
    <ConfirmDialog
      open
      onOpenChange={ignore}
      onConfirm={ignore}
      title="Remove Ana?"
      description="Ana will lose access."
    />
  ),
  CurrencyInput: <CurrencyInput aria-label="Amount" value={25} />,
  Dialog: (
    <Dialog open>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add a person</DialogTitle>
          <DialogDescription>They get an email.</DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button>Add</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  Divider: <Divider>or</Divider>,
  DonutChart: (
    <DonutChart
      aria-label="Giving by fund"
      data={[
        { label: "General", value: 75 },
        { label: "Missions", value: 25 },
      ]}
    />
  ),
  Drawer: (
    <Drawer open>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Filters</DrawerTitle>
          <DrawerDescription>Narrow the list.</DrawerDescription>
        </DrawerHeader>
        <DrawerBody>Status</DrawerBody>
        <DrawerFooter>
          <Button>Apply</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
  DropdownMenu: (
    <DropdownMenu>
      <DropdownMenuTrigger>More</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuItem>Archive</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
  FormField: (
    <FormField label="Email" htmlFor="sample-email" error="Add an email." required>
      <Input id="sample-email" type="email" error />
    </FormField>
  ),
  Layout: (
    <Container size="sm">
      <Stack gap={2}>
        <Grid columns={2}>
          <Box surface="muted" padding={4}>
            One
          </Box>
          <Box>Two</Box>
        </Grid>
      </Stack>
    </Container>
  ),
  LineChart: <LineChart aria-label="Giving trend" data={months} series={series} area />,
  List: (
    <List divided bordered>
      <ListItem title="Ana Diaz" description="Kids ministry" href="/ana" trailing="9:41" />
      <ListItem title="Ben Ode" onClick={ignore} selected={false} />
    </List>
  ),
  Marquee: (
    <Marquee>
      <TextLink href="/partners">Partners</TextLink>
    </Marquee>
  ),
  NavigationMenu: (
    <NavigationMenu
      items={[
        { label: "Home", href: "/", active: true },
        { label: "Ministries", items: [{ label: "Kids", href: "/kids" }] },
      ]}
    />
  ),
  NumberTicker: <NumberTicker value={1200} />,
  Pagination: <Pagination currentPage={2} totalPages={5} onPageChange={ignore} />,
  Pattern: <Pattern name="quatrefoil" />,
  Progress: <Progress aria-label="Building fund" value={62} showValue />,
  RadioGroup: (
    <RadioGroup label="How often?" defaultValue="once">
      <Radio value="once">Once</Radio>
      <Radio value="monthly" description="On the first">
        Monthly
      </Radio>
    </RadioGroup>
  ),
  SearchBar: <SearchBar aria-label="Search people" value="ana" onValueChange={ignore} loading />,
  Select: (
    <Select defaultValue="kids">
      <SelectTrigger aria-label="Ministry">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="kids">Kids</SelectItem>
      </SelectContent>
    </Select>
  ),
  Sidebar: (
    <Sidebar>
      <SidebarHeader>Congregation</SidebarHeader>
      <SidebarContent>
        <SidebarSection>
          <SidebarSectionTitle>People</SidebarSectionTitle>
          <SidebarLink href="/members" active>
            Members
          </SidebarLink>
        </SidebarSection>
        <SidebarSeparator />
      </SidebarContent>
      <SidebarFooter>Ana Diaz</SidebarFooter>
    </Sidebar>
  ),
  Skeleton: <Skeleton className="h-4 w-40" />,
  Slider: <Slider label="Pledge" defaultValue={40} marks={["0", "50", "100"]} />,
  Snackbar: <Snackbar open onOpenChange={ignore} message="Archived." actionLabel="Undo" />,
  Sparkline: <Sparkline aria-label="Giving, last 4 weeks" values={[3, 5, 4, 8]} />,
  SpeedDial: (
    <SpeedDial
      aria-label="Create"
      actions={[{ label: "Gift", icon: <svg aria-hidden="true" />, onSelect: ignore }]}
    />
  ),
  Spinner: <Spinner />,
  SpotlightCard: <SpotlightCard>Serve with us</SpotlightCard>,
  StatCard: <StatCard label="Giving" value="$12,400" change={8} changeLabel="since May" />,
  Stepper: <Stepper steps={[{ label: "You" }, { label: "Pay" }, { label: "Done" }]} current={1} />,
  Switch: <Switch aria-label="Give every month" />,
  Table: (
    <Table>
      <TableCaption>Gifts this week</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead>Name</TableHead>
          <TableHead>Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>Ana</TableCell>
          <TableCell>$50</TableCell>
        </TableRow>
      </TableBody>
      <TableFooter>
        <TableRow>
          <TableCell>Total</TableCell>
          <TableCell>$50</TableCell>
        </TableRow>
      </TableFooter>
    </Table>
  ),
  Tabs: (
    <Tabs defaultValue="people">
      <TabsList aria-label="Records">
        <TabsTrigger value="people">People</TabsTrigger>
        <TabsTrigger value="gifts">Gifts</TabsTrigger>
      </TabsList>
      <TabsContent value="people">Ana Diaz</TabsContent>
      <TabsContent value="gifts">$50</TabsContent>
    </Tabs>
  ),
  Textarea: <Textarea aria-label="Prayer request" />,
  Toast: (
    <ToastProvider>
      <Toast open variant="success">
        <ToastTitle>Saved</ToastTitle>
        <ToastDescription>Ana can sign in now.</ToastDescription>
        <ToastAction altText="Undo">Undo</ToastAction>
        <ToastClose />
      </Toast>
      <ToastViewport />
    </ToastProvider>
  ),
  ToggleGroup: (
    <ToggleGroup
      aria-label="View"
      options={[
        { value: "list", label: "List" },
        { value: "grid", label: "Grid" },
      ]}
      value={["list"]}
      onValueChange={ignore}
    />
  ),
  Tooltip: (
    <Tooltip content="Edit this person">
      <button>Edit</button>
    </Tooltip>
  ),
  Typography: <Typography variant="h2">This Sunday</Typography>,
};
